import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        password: {
            type: String,
            required: true, // 👈 ALWAYS REQUIRED
        },

        role: {
            type: String,
            enum: ['superadmin', 'admin', 'user'],
            required: true,
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

export default mongoose.model('User', UserSchema);
