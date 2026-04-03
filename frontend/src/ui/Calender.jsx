import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
    CalendarApp,
    CalendarRenderer,
    createEventsPlugin,
    createStandardViews,
    getCalendarColorsForHex
} from '@dayflow/core';
import '@dayflow/core/dist/styles.css';
import '@dayflow/core/dist/styles.components.css';
import { apiRequest } from '../lib/api';

const calendarDefinitions = [
    buildCalendar('focus', 'Focus Sprints', '#00ff80'),
    buildCalendar('body-double', 'Body Double', '#0ea5e9'),
    buildCalendar('planning', 'Planning', '#f97316')
];

function buildCalendar(id, name, hex) {
    const { colors, darkColors } = getCalendarColorsForHex(hex);

    return {
        id,
        name,
        colors,
        darkColors,
        isVisible: true
    };
}

function mapSessionToEvent(session) {
    return {
        id: session.id,
        title: session.title,
        description: session.description,
        start: new Date(session.start),
        end: new Date(session.end),
        allDay: false,
        calendarId: session.calendarId ?? 'focus',
        meta: {
            zone: session.zone,
            attendees: session.attendees
        }
    };
}

function mapEventToSession(event) {
    return {
        id: event.id,
        title: event.title,
        description: event.description ?? '',
        start: new Date(event.start).toISOString(),
        end: new Date(event.end).toISOString(),
        calendarId: event.calendarId ?? 'focus',
        zone: event.meta?.zone ?? 'Focus Room',
        attendees: event.meta?.attendees ?? 1
    };
}

export default function Calendar() {
    const containerRef = useRef(null);
    const [sessions, setSessions] = useState([]);
    const [status, setStatus] = useState('loading');
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;

        async function loadSessions() {
            try {
                setStatus('loading');
                const data = await apiRequest('/sessions');
                if (cancelled) {
                    return;
                }

                setSessions(data.sessions ?? []);
                setStatus('ready');
            } catch (loadError) {
                if (cancelled) {
                    return;
                }

                setError(loadError.message);
                setStatus('error');
            }
        }

        loadSessions();

        return () => {
            cancelled = true;
        };
    }, []);

    const dayflowEvents = useMemo(() => sessions.map(mapSessionToEvent), [sessions]);

    useEffect(() => {
        if (!containerRef.current || status !== 'ready') {
            return undefined;
        }

        const app = new CalendarApp({
            views: createStandardViews({
                day: { startHour: 6, endHour: 23 },
                week: { startHour: 6, endHour: 23 },
                month: {}
            }),
            plugins: [
                createEventsPlugin({
                    defaultEvents: dayflowEvents
                })
            ],
            events: dayflowEvents,
            defaultView: 'week',
            initialDate: new Date(),
            calendars: calendarDefinitions,
            defaultCalendar: 'focus',
            theme: { mode: 'dark' },
            callbacks: {
                onEventCreate: async (event) => {
                    const created = await apiRequest('/sessions', {
                        method: 'POST',
                        body: JSON.stringify(mapEventToSession(event))
                    });

                    setSessions((current) => {
                        const next = current.filter((item) => item.id !== created.session.id);
                        next.push(created.session);
                        return next;
                    });
                },
                onEventUpdate: async (event) => {
                    const updated = await apiRequest(`/sessions/${event.id}`, {
                        method: 'PUT',
                        body: JSON.stringify(mapEventToSession(event))
                    });

                    setSessions((current) =>
                        current.map((item) =>
                            item.id === updated.session.id ? updated.session : item
                        )
                    );
                },
                onEventDelete: async (eventId) => {
                    await apiRequest(`/sessions/${eventId}`, {
                        method: 'DELETE'
                    });

                    setSessions((current) => current.filter((item) => item.id !== eventId));
                }
            }
        });

        const renderer = new CalendarRenderer(app);
        renderer.mount(containerRef.current);

        return () => {
            renderer.unmount();
        };
    }, [dayflowEvents, status]);

    return (
        <div className="min-h-screen bg-[#050816] px-4 py-6 text-white sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col gap-6">
                <header className="rounded-[28px] border border-emerald-400/20 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),_transparent_35%),linear-gradient(180deg,_rgba(10,18,34,0.98),_rgba(4,8,18,0.98))] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-3">
                            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300/80">
                                Session Planner
                            </p>
                            <div>
                                <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                                    Calendar powered by DayFlow
                                </h1>
                                <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                                    Drag, resize, and create focus sessions. Changes persist through
                                    the new Express API.
                                </p>
                            </div>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-3">
                            <StatCard label="Focus Sprints" value={countSessions(sessions, 'focus')} />
                            <StatCard
                                label="Body Double"
                                value={countSessions(sessions, 'body-double')}
                            />
                            <StatCard label="Planning" value={countSessions(sessions, 'planning')} />
                        </div>
                    </div>
                </header>

                {status === 'loading' ? (
                    <div className="rounded-[24px] border border-white/10 bg-white/5 p-10 text-center text-slate-300">
                        Loading sessions from the API...
                    </div>
                ) : null}

                {status === 'error' ? (
                    <div className="rounded-[24px] border border-rose-400/30 bg-rose-500/10 p-10 text-center text-rose-100">
                        <p className="text-lg font-semibold">Backend unavailable</p>
                        <p className="mt-2 text-sm text-rose-100/80">
                            Start the Express server on port `4000` and reload this page.
                        </p>
                        <p className="mt-2 text-xs text-rose-100/70">{error}</p>
                    </div>
                ) : null}

                <div className="rounded-[28px] border border-white/10 bg-[#09111f] p-3 shadow-[0_25px_70px_rgba(0,0,0,0.35)]">
                    <div className="rounded-[22px] border border-white/8 bg-white/95 text-slate-900">
                        <div ref={containerRef} className="min-h-[780px]" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value }) {
    return (
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-300">{label}</p>
            <p className="mt-2 text-2xl font-black text-white">{value}</p>
        </div>
    );
}

function countSessions(sessions, calendarId) {
    return sessions.filter((session) => (session.calendarId ?? 'focus') === calendarId).length;
}
