const express = require('express');
const { google } = require('googleapis');
const router = express.Router();
require('dotenv').config();

// Configuração do OAuth2
const oauth2Client = new google.auth.OAuth2(
    process.env.CLIENT_ID,
    process.env.CLIENT_SECRET,
    process.env.REDIRECT_URI
);

oauth2Client.setCredentials({ refresh_token: process.env.REFRESH_TOKEN });

const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

// Rota para listar eventos
router.get('/events', async (req, res) => {
    try {
        const response = await calendar.events.list({
            calendarId: 'primary',
            timeMin: new Date().toISOString(),
            maxResults: 10,
            singleEvents: true,
            orderBy: 'startTime',
        });
        res.json(response.data.items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Rota para criar evento/publicação
router.post('/events', async (req, res) => {
    try {
        const { title, description, date } = req.body;
        const event = {
            summary: title,
            description: description,
            start: { dateTime: date },
            end: { dateTime: new Date(new Date(date).getTime() + 60*60*1000) } // 1 hora de duração
        };
        const response = await calendar.events.insert({ calendarId: 'primary', resource: event });
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
