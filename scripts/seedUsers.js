import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import User from '../src/models/User.js';

const MONGO_URI = 'mongodb://127.0.0.1:27017/bhajan-app';

async function seed() {
    await mongoose.connect(MONGO_URI);

    const users = [
        {
            username: 'superadmin',
            password: await bcrypt.hash('superadmin', 10), // 👈 ignored
            role: 'superadmin',
        },
        {
            username: 'admin',
            password: await bcrypt.hash('admin', 10),
            role: 'admin',
        },
        {
            username: 'user',
            password: await bcrypt.hash('user', 10),
            role: 'user',
        },
    ];

    for (const u of users) {
        const exists = await User.findOne({ username: u.username });
        if (!exists) {
            await User.create(u);
            console.log(`✅ ${u.username} created`);
        }
    }

    process.exit();
}

seed();
