const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Prevent caching for HTML files
app.use((req, res, next) => {
    if (req.url.endsWith('.html') || req.url === '/' || req.url === '/login') {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    }
    next();
});

// Log every request
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// --- Supabase Configuration ---
const SUPABASE_URL = 'https://sjwikcgmvkewgeuanony.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNqd2lrY2dtdmtld2dldWFub255Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2NzUzMTcsImV4cCI6MjA5MDI1MTMxN30.8Gf3NjNXbv_qnjq64TwLtzKzfe4xmJT-ciK34BJ7GM0';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
const BUCKET_NAME = 'cloud_simulation';

// Database configuration
const DB_FILE = path.join(__dirname, 'users.json');
const FILES_DB = path.join(__dirname, 'files.json');

// Ensure database files exist
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([{ username: 'admin', password: 'admin123', token: 'simulated-token-admin' }]));
}
if (!fs.existsSync(FILES_DB)) {
    fs.writeFileSync(FILES_DB, JSON.stringify([]));
}

// Helper functions for DB
const getUsers = () => JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
const getFiles = () => {
    try {
        const data = fs.readFileSync(FILES_DB, 'utf8');
        return JSON.parse(data) || [];
    } catch (e) {
        return [];
    }
};
const saveFileMetadata = (file) => {
    const files = getFiles();
    files.push(file);
    fs.writeFileSync(FILES_DB, JSON.stringify(files, null, 2));
};

// Authentication routes (same as before)
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'login.html')));
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) res.json({ token: user.token, username: user.username });
    else res.status(401).json({ message: 'Invalid credentials' });
});

app.post('/register', (req, res) => {
    const { username, password } = req.body;
    const users = getUsers();
    
    // Check for existing username
    if (users.find(u => u.username === username)) {
        return res.status(400).json({ message: 'Username already exists' });
    }

    // Enforce limit: 1 Admin + 5 Regular Users = 6 total users
    if (users.length >= 6) {
        return res.status(400).json({ message: 'User registration limit reached (Max 5 users + 1 Admin)' });
    }

    const newUser = { username, password, token: 'simulated-token-' + Date.now() };
    users.push(newUser);
    fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
    res.status(201).json({ message: 'User registered successfully' });
});

const authenticate = (req, res, next) => {
    const token = req.headers['authorization'];
    const users = getUsers();
    const user = users.find(u => u.token === token);
    if (user) { req.user = user; next(); }
    else res.status(403).json({ message: 'Unauthorized access' });
};

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'frontend.html')));

// --- Supabase Storage Logic ---
const upload = multer({ storage: multer.memoryStorage() });
const QUOTA_LIMIT = 150 * 1024 * 1024; // 150 MB in bytes

app.post('/upload', authenticate, upload.single('file'), async (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    // Enforce storage quota
    const allFiles = getFiles();
    const userFiles = allFiles.filter(f => f.uploadedBy === req.user.username);
    const usedStorage = userFiles.reduce((total, file) => total + (file.size || 0), 0);

    if (usedStorage + req.file.size > QUOTA_LIMIT) {
        return res.status(400).json({ 
            message: `Quota exceeded. You have used ${(usedStorage / (1024 * 1024)).toFixed(2)} MB of your 150 MB limit.` 
        });
    }

    const fileName = `${Date.now()}_${req.file.originalname.replace(/[^a-zA-Z0-9.]/g, '_')}`;
    
    try {
        const { data, error } = await supabase.storage
            .from(BUCKET_NAME)
            .upload(fileName, req.file.buffer, {
                contentType: req.file.mimetype,
                upsert: false
            });

        if (error) throw error;

        const { data: { publicUrl } } = supabase.storage
            .from(BUCKET_NAME)
            .getPublicUrl(fileName);

        const fileMetadata = {
            id: fileName,
            name: req.file.originalname,
            url: publicUrl,
            size: req.file.size,
            resourceType: req.file.mimetype.startsWith('image/') ? 'image' : 'raw',
            uploadedBy: req.user.username
        };

        saveFileMetadata(fileMetadata);
        res.json({ message: 'File uploaded to Supabase!', file: fileMetadata });
    } catch (err) {
        console.error('Upload error:', err);
        res.status(500).json({ message: 'Error uploading to Supabase' });
    }
});

app.get('/files', authenticate, (req, res) => res.json(getFiles()));

app.get('/admin/usage', authenticate, (req, res) => {
    if (req.user.username !== 'admin') {
        return res.status(403).json({ message: 'Admin access required' });
    }

    const allFiles = getFiles();
    const users = getUsers();
    
    const usageReport = users.map(user => {
        const userFiles = allFiles.filter(f => f.uploadedBy === user.username);
        const totalBytes = userFiles.reduce((sum, f) => sum + (f.size || 0), 0);
        return {
            username: user.username,
            usedMB: (totalBytes / (1024 * 1024)).toFixed(2),
            fileCount: userFiles.length
        };
    });

    res.json(usageReport);
});

app.delete('/delete/:fileName(*)', authenticate, async (req, res) => {
    const fileName = req.params.fileName;
    try {
        const { error } = await supabase.storage.from(BUCKET_NAME).remove([fileName]);
        if (error) throw error;

        const files = getFiles();
        const updatedFiles = files.filter(f => f.id !== fileName);
        fs.writeFileSync(FILES_DB, JSON.stringify(updatedFiles, null, 2));

        res.json({ message: 'File removed from Supabase' });
    } catch (err) {
        console.error('Delete error:', err);
        res.status(500).json({ message: 'Error deleting from Supabase' });
    }
});

const PORT = 3000;
const os = require('os');
const networkInterfaces = os.networkInterfaces();
let ipAddress = 'localhost';
for (const interfaceName in networkInterfaces) {
    const interfaces = networkInterfaces[interfaceName];
    for (const iface of interfaces) {
        if (iface.family === 'IPv4' && !iface.internal) {
            ipAddress = iface.address;
            break;
        }
    }
}

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at: http://localhost:${PORT}`);
    console.log(`Network: http://${ipAddress}:${PORT}`);
});