import Sakhi from '../models/Sakhi.js';

export const getAllSakhi = async (req, res) => {
    const list = await Sakhi.find().sort({ createdAt: -1 });
    res.json(list);
};

export const createSakhi = async (req, res) => {
    const sakhi = await Sakhi.create(req.body);
    res.status(201).json(sakhi);
};

export const updateSakhi = async (req, res) => {
    const sakhi = await Sakhi.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(sakhi);
};

export const deleteSakhi = async (req, res) => {
    await Sakhi.findByIdAndDelete(req.params.id);
    res.sendStatus(204);
};
