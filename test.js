const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Włączamy CORS, żeby Twoja strona mogła bez problemu pobierać dane z tego API
app.use(cors());

app.get('/status', async (req, res) => {
    try {
        const response = await axios.get('https://servers-frontend.fivem.net/api/servers/single/q9ozdp', {
            headers: {
                // Podajemy się za curla, żeby uniknąć blokad
                'User-Agent': 'curl/8.5.0',
                'Accept': 'application/json'
            }
        });

        // Wysyłamy tylko to, co najważniejsze (liczbę graczy) lub cały obiekt
        res.json({
            online: true,
            clients: response.data.Data.clients,
            maxClients: response.data.Data.sv_maxclients,
            hostname: response.data.Data.hostname
        });

    } catch (error) {
        console.error('Błąd pobierania z FiveM:', error.message);
        res.status(500).json({ online: false, error: 'Nie udało się pobrać statusu' });
    }
});

app.listen(PORT, () => {
    console.log(`API działa na http://localhost:${PORT}/status`);
});
