const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, 'data.json');

function getDefaultData() {
    return {
        profile: {
            id: 'agent-zero',
            name: 'Agent Zero',
            title: 'Level 12 Focus Adept',
            avatarUrl:
                'https://lh3.googleusercontent.com/aida-public/AB6AXuCTB9XFa2fJKx9ezW3I2DwbsCUkfIwyyMooMBAXy5fxTRVTBhhh9NXRC1rKjnJNvR0etKEDD4nI8-UZ5c96HdtTD6ZgfLS9V3QczzIpUukkGHiVLWj8LkloUZPAm-zwE4qgGxVGSjj1X2JSdAepTD79DbShnIcimZO4JtHV7GIQrb7ux9V-wUnobnXMod8hdRt6roAzjdXLpvxc4r9j-DgqulInjEQcOxVVVTZybgy0t71aBuJCvT9jEpIy_QHbrw4ljYiYlKxRsHk',
            streakDays: 14,
            level: 12,
            xp: 850,
            xpTarget: 1000,
            weeklyGoalHours: 18,
            efficiencyGain: 2
        },
        sessions: [],
        leaderboard: []
    };
}

function ensureDataFile() {
    if (!fs.existsSync(dataFile)) {
        fs.writeFileSync(dataFile, JSON.stringify(getDefaultData(), null, 2));
    }
}

function readData() {
    ensureDataFile();
    const rawData = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    return {
        ...getDefaultData(),
        ...rawData
    };
}

function writeData(data) {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

function getSessionDurationHours(session) {
    const start = new Date(session.start).getTime();
    const end = new Date(session.end).getTime();
    return Math.max(end - start, 0) / 3600000;
}

function buildSessionStats(sessions) {
    const totalFocusHours = sessions.reduce((sum, session) => sum + getSessionDurationHours(session), 0);
    const upcomingSessions = [...sessions]
        .sort((left, right) => new Date(left.start).getTime() - new Date(right.start).getTime())
        .slice(0, 5);

    const byCalendar = sessions.reduce((accumulator, session) => {
        const key = session.calendarId ?? 'focus';
        accumulator[key] = (accumulator[key] ?? 0) + 1;
        return accumulator;
    }, {});

    return {
        totalSessions: sessions.length,
        totalFocusHours: Number(totalFocusHours.toFixed(1)),
        upcomingSessions,
        byCalendar
    };
}

function buildDashboardData(data) {
    const stats = buildSessionStats(data.sessions);
    const weeklyProgress = Math.min(
        100,
        Math.round((stats.totalFocusHours / Math.max(data.profile.weeklyGoalHours, 1)) * 100)
    );

    return {
        profile: data.profile,
        stats: {
            streakDays: data.profile.streakDays,
            totalFocusHours: stats.totalFocusHours,
            weeklyGoalHours: data.profile.weeklyGoalHours,
            weeklyProgress,
            level: data.profile.level,
            xp: data.profile.xp,
            xpTarget: data.profile.xpTarget,
            efficiencyGain: data.profile.efficiencyGain,
            sessionsCompleted: stats.totalSessions
        },
        upcomingSessions: stats.upcomingSessions
    };
}

function buildLeaderboard(data, range = 'weekly') {
    const validRange = ['weekly', 'monthly', 'all-time'].includes(range) ? range : 'weekly';
    const scale =
        validRange === 'monthly' ? 1.18 : validRange === 'all-time' ? 1.45 : 1;

    return data.leaderboard
        .map((entry) => ({
            ...entry,
            scoreHours: Number((entry.baseHours * scale).toFixed(1)),
            scoreLabel: `${Number((entry.baseHours * scale).toFixed(entry.baseHours % 1 ? 1 : 0))}h`
        }))
        .sort((left, right) => right.scoreHours - left.scoreHours)
        .map((entry, index) => ({
            ...entry,
            rank: index + 1
        }));
}

module.exports = {
    readData,
    writeData,
    buildDashboardData,
    buildLeaderboard,
    buildSessionStats
};
