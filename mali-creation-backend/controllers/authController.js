import Admin from "../models/Admin.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Generate Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });
};

// REGISTER
export const register = async (req, res) => {
    const { username, email, password } = req.body;

    const userExists = await Admin.findOne({ email });
    if (userExists) {
        return res.status(400).json({ message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
        username,
        email,
        password: hashedPassword,
    });

    res.json({
        _id: admin._id,
        token: generateToken(admin._id),
    });
};

// LOGIN
export const login = async (req, res) => {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (admin && (await bcrypt.compare(password, admin.password))) {
        res.json({
            _id: admin._id,
            token: generateToken(admin._id),
        });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
};