const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const workoutsRoutes = require('./routes/workouts');
const goalsRoutes = require('./routes/goals');
const nutritionRoutes = require('./routes/nutrition');
const moodRoutes = require('./routes/mood');
const { connectMongo } = require('./utils/mongo');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/workouts', workoutsRoutes);
app.use('/api/goals', goalsRoutes);
app.use('/api/nutrition', nutritionRoutes);
app.use('/api/mood', moodRoutes);

const PORT = process.env.PORT || 4000;

connectMongo(process.env.MONGODB_URI)
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server listening on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Mongo connection error', err);
        process.exit(1);
    });


