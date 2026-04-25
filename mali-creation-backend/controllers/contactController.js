import Contact from "../models/Contact.js";

export const sendMessage = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        const newMsg = await Contact.create({ name, email, message });

        res.status(201).json(newMsg);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};