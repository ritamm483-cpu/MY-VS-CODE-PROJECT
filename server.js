// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');


const { Mentor, Student, Request } = require('./models');


const app = express();
app.use(cors());
app.use(express.json());


// Serve frontend (optional) - if you keep public folder
app.use(express.static(path.join(__dirname, 'public')));


// Simple routes
app.post('/api/register/mentor', async (req, res) => {
try {
const m = new Mentor(req.body);
await m.save();
res.json({ success: true, mentor: m });
} catch (err) {
res.status(500).json({ success: false, error: err.message });
}
});


app.post('/api/register/student', async (req, res) => {
try {
const s = new Student(req.body);
await s.save();
res.json({ success: true, student: s });
} catch (err) {
res.status(500).json({ success: false, error: err.message });
}
});


app.get('/api/mentors', async (req, res) => {
// Optional query params: ability, city
const { ability, city, q } = req.query;
const filter = {};
if (ability) filter.abilities = { $in: [ability] };
if (city) filter.city = city;
if (q) filter.$or = [{ name: new RegExp(q, 'i') }, { role: new RegExp(q, 'i') }];


const mentors = await Mentor.find(filter).lean();
res.json(mentors);
});


app.get('/api/mentors/:id', async (req, res) => {
const m = await Mentor.findById(req.params.id).lean();
if (!m) return res.status(404).json({ error: 'Mentor not found' });
res.json(m);
});


app.post('/api/mentors/:id/request', async (req, res) => {
try {
const mentorId = req.params.id;
const { studentId, message } = req.body;
const r = new Request({ mentorId, studentId, message, status: 'pending', createdAt: new Date() });
await r.save();
res.json({ success: true, request: r });
} catch (err) {
res.status(500).json({ success: false, error: err.message });
}
});


// Start server
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/edusphere_demo';


mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => {
console.log('MongoDB connected');
app.listen(PORT, () => console.log('Server running on http://localhost:' + PORT));
.catch(err => console.error('MongoDB error', err));