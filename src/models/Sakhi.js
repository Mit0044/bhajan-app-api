import mongoose from 'mongoose';

const SakhiSchema = new mongoose.Schema(
    {
        sakhi: { type: String, required: true },
        bookName: { type: String, required: true },
        pageNumber: { type: Number, required: true },
    },
    { timestamps: true }
);

export default mongoose.model('Sakhi', SakhiSchema);
