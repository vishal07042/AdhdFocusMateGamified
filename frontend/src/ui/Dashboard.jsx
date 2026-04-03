import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../lib/api';

function formatHours(value) {
    return `${Number(value ?? 0).toFixed(1)} hrs`;
}

function formatSessionDate(value) {
    const date = new Date(value);
    return {
        time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
        day: date.toLocaleDateString([], { weekday: 'short' })
    };
}

export default function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [status, setStatus] = useState('loading');
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;

        async function loadDashboard() {
            try {
                setStatus('loading');
                const data = await apiRequest('/dashboard');
                if (cancelled) {
                    return;
                }

                setDashboard(data);
                setStatus('ready');
            } catch (loadError) {
                if (cancelled) {
                    return;
                }

                setError(loadError.message);
                setStatus('error');
            }
        }

        loadDashboard();

        return () => {
            cancelled = true;
        };
    }, []);

    const stats = dashboard?.stats;
    const profile = dashboard?.profile;
    const upcomingSessions = useMemo(() => dashboard?.upcomingSessions ?? [], [dashboard]);

    return (
        <div className="min-h-screen bg-[#030712] text-white">
            <div className="mx-auto flex min-h-screen max-w-7xl overflow-hidden">
                <aside className="hidden w-72 shrink-0 border-r border-emerald-400/10 bg-[#07101d] p-6 lg:flex lg:flex-col lg:justify-between">
                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-400 text-black">
                                <span className="material-symbols-outlined">bolt</span>
                            </div>
                            <div>
                                <p className="text-lg font-black">Neuro-Flow</p>
                                <p className="text-xs uppercase tracking-[0.25em] text-emerald-300/70">
                                    Command Grid
                                </p>
                            </div>
                        </div>

                        <nav className="space-y-2 text-sm">
                            <NavLink label="Command Center" icon="grid_view" to="/dashboard" active />
                            <NavLink label="Calendar" icon="calendar_month" to="/calendar" />
                            <NavLink label="Leaderboard" icon="trophy" to="/leaderboard" />
                            <NavLink label="Badges" icon="military_tech" to="/badges" />
                        </nav>

                        <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-emerald-300">
                                Live Streak
                            </p>
                            <div className="mt-3 flex items-end gap-2">
                                <span className="text-4xl font-black">{stats?.streakDays ?? '--'}</span>
                                <span className="pb-1 text-sm text-emerald-200/80">days</span>
                            </div>
                            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                                <div
                                    className="h-full rounded-full bg-emerald-400"
                                    style={{ width: `${Math.min((stats?.streakDays ?? 0) * 5, 100)}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                        <div className="flex items-center gap-3">
                            <img
                                alt="Profile avatar"
                                className="size-11 rounded-full object-cover"
                                src={profile?.avatarUrl}
                            />
                            <div>
                                <p className="font-bold">{profile?.name ?? 'Loading...'}</p>
                                <p className="text-xs text-white/50">{profile?.title ?? ''}</p>
                            </div>
                        </div>
                    </div>
                </aside>

                <main className="flex-1 p-6 sm:p-8 lg:p-10">
                    <header className="rounded-[28px] border border-emerald-400/15 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.16),_transparent_35%),linear-gradient(180deg,_rgba(8,18,34,0.95),_rgba(4,8,18,0.98))] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                        <p className="text-xs font-bold uppercase tracking-[0.35em] text-emerald-300/80">
                            Dashboard
                        </p>
                        <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
                            Welcome back, {profile?.name ?? 'Agent'}.
                        </h1>
                        <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
                            Your workspace is now backed by the API. Focus stats, session history,
                            and upcoming work blocks all come from the backend.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                                className="rounded-xl bg-emerald-400 px-5 py-3 text-sm font-black uppercase tracking-[0.2em] text-black transition hover:bg-emerald-300"
                                to="/calendar"
                            >
                                Open Calendar
                            </Link>
                            <Link
                                className="rounded-xl border border-white/10 px-5 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white/80 transition hover:border-white/20 hover:text-white"
                                to="/leaderboard"
                            >
                                View Ranking
                            </Link>
                        </div>
                    </header>

                    {status === 'loading' ? (
                        <StatePanel message="Loading dashboard data from the backend..." />
                    ) : null}

                    {status === 'error' ? (
                        <StatePanel
                            danger
                            message={`Backend unavailable. ${error || 'Unable to load dashboard data.'}`}
                        />
                    ) : null}

                    {status === 'ready' && stats ? (
                        <>
                            <section className="mt-8 grid gap-6 md:grid-cols-3">
                                <MetricCard
                                    label="Current Streak"
                                    value={`${stats.streakDays} days`}
                                    detail={`+${stats.efficiencyGain}% efficiency spike`}
                                    icon="local_fire_department"
                                />
                                <MetricCard
                                    label="Focus Hours"
                                    value={formatHours(stats.totalFocusHours)}
                                    detail={`${stats.weeklyProgress}% of ${stats.weeklyGoalHours}h weekly goal`}
                                    icon="hourglass_empty"
                                />
                                <MetricCard
                                    label="Experience"
                                    value={`Level ${stats.level}`}
                                    detail={`${stats.xp} / ${stats.xpTarget} XP`}
                                    icon="military_tech"
                                />
                            </section>

                            <section className="mt-8 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
                                <div className="rounded-[26px] border border-white/10 bg-white/[0.03] p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/45">
                                                Upcoming Sessions
                                            </p>
                                            <h2 className="mt-2 text-2xl font-black">Next focus blocks</h2>
                                        </div>
                                        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                                            {stats.sessionsCompleted} total sessions
                                        </span>
                                    </div>

                                    <div className="mt-5 space-y-3">
                                        {upcomingSessions.map((session) => (
                                            <SessionRow key={session.id} session={session} />
                                        ))}
                                    </div>
                                </div>

                                <div className="rounded-[26px] border border-white/10 bg-white/[0.03] p-6">
                                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/45">
                                        Current Profile
                                    </p>
                                    <div className="mt-5 flex items-center gap-4">
                                        <img
                                            alt="Profile avatar"
                                            className="size-16 rounded-2xl object-cover"
                                            src={profile?.avatarUrl}
                                        />
                                        <div>
                                            <p className="text-xl font-black">{profile?.name}</p>
                                            <p className="text-sm text-white/50">{profile?.title}</p>
                                        </div>
                                    </div>
                                    <div className="mt-6 space-y-3 text-sm">
                                        <InfoRow label="Weekly target" value={`${stats.weeklyGoalHours}h`} />
                                        <InfoRow label="XP to next level" value={`${stats.xpTarget - stats.xp}`} />
                                        <InfoRow label="Completed sessions" value={`${stats.sessionsCompleted}`} />
                                    </div>
                                </div>
                            </section>
                        </>
                    ) : null}
                </main>
            </div>
        </div>
    );
}

function NavLink({ label, icon, to, active = false }) {
    return (
        <Link
            className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                active
                    ? 'bg-emerald-400/10 text-emerald-300'
                    : 'text-white/55 hover:bg-white/5 hover:text-white'
            }`}
            to={to}
        >
            <span className="material-symbols-outlined">{icon}</span>
            <span>{label}</span>
        </Link>
    );
}

function MetricCard({ label, value, detail, icon }) {
    return (
        <div className="rounded-[24px] border border-white/10 bg-[#08101d] p-6">
            <div className="flex items-center gap-3 text-emerald-300">
                <span className="material-symbols-outlined">{icon}</span>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/50">{label}</p>
            </div>
            <p className="mt-5 text-4xl font-black">{value}</p>
            <p className="mt-2 text-sm text-emerald-200/75">{detail}</p>
        </div>
    );
}

function SessionRow({ session }) {
    const { time, day } = formatSessionDate(session.start);

    return (
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-black/20 p-4">
            <div className="flex items-center gap-4">
                <div className="min-w-16 border-r border-white/10 pr-4 text-center">
                    <p className="text-xl font-black">{time}</p>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">{day}</p>
                </div>
                <div>
                    <p className="font-bold">{session.title}</p>
                    <p className="text-sm text-white/45">
                        {session.zone} · {session.attendees} attendees
                    </p>
                </div>
            </div>
            <span className="rounded-full border border-emerald-400/30 px-3 py-1 text-xs uppercase tracking-[0.2em] text-emerald-300">
                {session.calendarId}
            </span>
        </div>
    );
}

function InfoRow({ label, value }) {
    return (
        <div className="flex items-center justify-between rounded-xl border border-white/8 bg-black/20 px-4 py-3">
            <span className="text-white/50">{label}</span>
            <span className="font-bold">{value}</span>
        </div>
    );
}

function StatePanel({ message, danger = false }) {
    return (
        <div
            className={`mt-8 rounded-[24px] border p-6 text-sm ${
                danger
                    ? 'border-rose-400/30 bg-rose-500/10 text-rose-100'
                    : 'border-white/10 bg-white/[0.03] text-white/70'
            }`}
        >
            {message}
        </div>
    );
}
