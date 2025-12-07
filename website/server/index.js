const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3001; // Backend runs on 3001
const RASA_URL = 'http://localhost:5005/webhooks/rest/webhook';

// Allow React (port 3000) to talk to this server
app.use(cors());
app.use(express.json());

// Chat Endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { message, sender } = req.body;
        console.log(`User: ${message}`);

        // Forward to Rasa
        const rasaResponse = await axios.post(RASA_URL, {
            sender: sender,
            message: message
        });

        res.json(rasaResponse.data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Rasa Server Error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});