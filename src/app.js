import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.routes.js';
import sakhiRoutes from './routes/sakhi.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/sakhi', sakhiRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});

export default app;
