import fetch from 'node-fetch';
import express from 'express';
import cors from 'cors';
import path from 'path';
const app = express();
const PORT = 3000;
const router = express.Router();

app.use(cors());

app.use(express.json());

app.post('/', async (req, res) => {
    const url = req.body.url;
    try {
        const response = await fetch(url);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).json({ error: 'Failed to fetch data' });
    }
});
app.get('/', (req, res) => {
    res.send("hello world")
    // res.sendFile(path.join(__dirname+'/twitterAPI_v1.8.html'));
    // res.render('twitterAPI_v1.8.html');
});

app.listen(PORT, () => {
    console.log(`CORS proxy server is running on http://localhost:${PORT}`);
});
