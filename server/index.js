const express = require('express');
const cors = require('cors');
const { randomUUID } = require('crypto');
const {
    buildDashboardData,
    buildLeaderboard,
    buildSessionStats,
    readData,
    writeData
} = require('./data-store');

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(
    cors({
        origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
    })
);
app.use(express.json());

function createHttpError(status, message) {
    const error = new Error(message);
    error.status = status;
    return error;
}

function validateIsoDate(value, fieldName) {
    const date = new Date(value);
    if (!value || Number.isNaN(date.getTime())) {
        throw createHttpError(400, `${fieldName} must be a valid ISO datetime`);
    }
    return date.toISOString();
}

function normalizeSessionPayload(payload, currentSession) {
    const normalized = {
        id: currentSession?.id ?? payload.id ?? randomUUID(),
        title: `${payload.title ?? currentSession?.title ?? ''}`.trim(),
        description: `${payload.description ?? currentSession?.description ?? ''}`.trim(),
        start: validateIsoDate(payload.start ?? currentSession?.start, 'start'),
        end: validateIsoDate(payload.end ?? currentSession?.end, 'end'),
        calendarId: payload.calendarId ?? currentSession?.calendarId ?? 'focus',
        zone: `${payload.zone ?? currentSession?.zone ?? 'Focus Room'}`.trim(),
        attendees: Number(payload.attendees ?? currentSession?.attendees ?? 1)
    };

    if (!normalized.title) {
        throw createHttpError(400, 'title is required');
    }

    if (!Number.isFinite(normalized.attendees) || normalized.attendees < 1) {
        throw createHttpError(400, 'attendees must be a positive number');
    }

    if (new Date(normalized.end).getTime() <= new Date(normalized.start).getTime()) {
        throw createHttpError(400, 'end must be after start');
    }

    return normalized;
}

function normalizeProfilePayload(payload, currentProfile) {
    return {
        ...currentProfile,
        name: `${payload.name ?? currentProfile.name}`.trim(),
        title: `${payload.title ?? currentProfile.title}`.trim(),
        avatarUrl: `${payload.avatarUrl ?? currentProfile.avatarUrl}`.trim(),
        streakDays: Number(payload.streakDays ?? currentProfile.streakDays),
        level: Number(payload.level ?? currentProfile.level),
        xp: Number(payload.xp ?? currentProfile.xp),
        xpTarget: Number(payload.xpTarget ?? currentProfile.xpTarget),
        weeklyGoalHours: Number(payload.weeklyGoalHours ?? currentProfile.weeklyGoalHours),
        efficiencyGain: Number(payload.efficiencyGain ?? currentProfile.efficiencyGain)
    };
}

app.get('/api/health', (_request, response) => {
    response.json({ ok: true, service: 'adhdfocus-api' });
});

app.get('/api/dashboard', (_request, response) => {
    const data = readData();
    response.json(buildDashboardData(data));
});

app.get('/api/profile', (_request, response) => {
    const data = readData();
    response.json({ profile: data.profile });
});

app.patch('/api/profile', (request, response, next) => {
    try {
        const data = readData();
        data.profile = normalizeProfilePayload(request.body, data.profile);
        writeData(data);
        response.json({ profile: data.profile });
    } catch (error) {
        next(error);
    }
});

app.get('/api/leaderboard', (request, response) => {
    const data = readData();
    response.json({
        range: request.query.range ?? 'weekly',
        entries: buildLeaderboard(data, request.query.range)
    });
});

app.get('/api/sessions', (request, response) => {
    const data = readData();
    const { calendarId } = request.query;
    const sessions = calendarId
        ? data.sessions.filter((session) => session.calendarId === calendarId)
        : data.sessions;

    response.json({
        sessions,
        stats: buildSessionStats(sessions)
    });
});

app.get('/api/sessions/:id', (request, response, next) => {
    try {
        const data = readData();
        const session = data.sessions.find((item) => item.id === request.params.id);
        if (!session) {
            throw createHttpError(404, 'Session not found');
        }

        response.json({ session });
    } catch (error) {
        next(error);
    }
});

app.post('/api/sessions', (request, response, next) => {
    try {
        const data = readData();
        const session = normalizeSessionPayload(request.body);

        data.sessions.push(session);
        writeData(data);

        response.status(201).json({ session });
    } catch (error) {
        next(error);
    }
});

app.put('/api/sessions/:id', (request, response, next) => {
    try {
        const data = readData();
        const index = data.sessions.findIndex((session) => session.id === request.params.id);
        if (index === -1) {
            throw createHttpError(404, 'Session not found');
        }

        const updated = normalizeSessionPayload(request.body, data.sessions[index]);
        data.sessions[index] = updated;
        writeData(data);

        response.json({ session: updated });
    } catch (error) {
        next(error);
    }
});

app.delete('/api/sessions/:id', (request, response, next) => {
    try {
        const data = readData();
        const nextSessions = data.sessions.filter((session) => session.id !== request.params.id);
        if (nextSessions.length === data.sessions.length) {
            throw createHttpError(404, 'Session not found');
        }

        data.sessions = nextSessions;
        writeData(data);
        response.status(204).send();
    } catch (error) {
        next(error);
    }
});

app.use((error, _request, response, _next) => {
    const status = error.status || 500;
    response.status(status).json({
        error: error.message || 'Internal server error'
    });
});

app.listen(port, () => {
    console.log(`Express API listening on http://localhost:${port}`);
});
