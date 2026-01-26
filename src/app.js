import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.routes.js';
import sakhiRoutes from './routes/sakhi.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

// Root route (for testing API)
app.get('/', (req, res) => {
    res.json({ message: 'Bhajan API is running' });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/sakhi', sakhiRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

export default app;
