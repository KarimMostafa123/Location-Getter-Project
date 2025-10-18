const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Store locations in a JSON file (in production, use a real database)
const DATA_FILE = path.join(__dirname, 'locations.json');

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ links: [] }));
}

// Helper functions
function readData() {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return { links: [] };
    }
}

function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// API Routes

// Create a new tracking link
app.post('/api/links', (req, res) => {
    const { name, message } = req.body;
    const trackingId = 'track_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    
    const data = readData();
    data.links.push({
        id: trackingId,
        name: name || 'Anonymous',
        message: message || '',
        created: new Date().toISOString(),
        location: null
    });
    writeData(data);
    
    res.json({ success: true, trackingId });
});

// Get all links with locations
app.get('/api/links', (req, res) => {
    const data = readData();
    res.json(data.links);
});

// Get a specific link
app.get('/api/links/:id', (req, res) => {
    const data = readData();
    const link = data.links.find(l => l.id === req.params.id);
    
    if (link) {
        res.json(link);
    } else {
        res.status(404).json({ error: 'Link not found' });
    }
});

// Save location for a tracking link
app.post('/api/location', (req, res) => {
    const { trackingId, location } = req.body;
    
    const data = readData();
    const linkIndex = data.links.findIndex(l => l.id === trackingId);
    
    if (linkIndex !== -1) {
        data.links[linkIndex].location = {
            ...location,
            timestamp: new Date().toISOString()
        };
        writeData(data);
        res.json({ success: true });
    } else {
        res.status(404).json({ error: 'Tracking link not found' });
    }
});

// Delete a link
app.delete('/api/links/:id', (req, res) => {
    const data = readData();
    data.links = data.links.filter(l => l.id !== req.params.id);
    writeData(data);
    res.json({ success: true });
});

// Serve the admin dashboard
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve the tracking page
app.get('/track', (req, res) => {
    res.sendFile(path.join(__dirname, 'track.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n🚀 Location Tracker Server Running!`);
    console.log(`\n📍 Local access: http://localhost:${PORT}`);
    console.log(`\n🌐 Network access: Check your local IP address`);
    console.log(`   Use ipconfig (Windows) or ifconfig (Mac/Linux) to find your IP`);
    console.log(`   Then share: http://YOUR_IP:${PORT}\n`);
});
