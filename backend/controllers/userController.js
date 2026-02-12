import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET);


const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await userModel.findOne({ email });
    if (!user) return res.json({ success: false, message: "User doesn't exist." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.json({ success: false, message: "Invalid credentials" });

    const token = createToken(user._id);
    res.json({ success: true, token });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Error during login" });
  }
};


const loginUserWithPIN = async (req, res) => {
  const { email, pin } = req.body;
  try {
    const user = await userModel.findOne({ email });
    if (!user) return res.json({ success: false, message: "User doesn't exist." });

    const isPinMatch = await bcrypt.compare(pin, user.pin);
    if (!isPinMatch) return res.json({ success: false, message: "Invalid PIN" });

    const token = createToken(user._id);
    res.json({ success: true, token });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Error during PIN login" });
  }
};


const registerUser = async (req, res) => {
  const { name, email, password, pin } = req.body;
  try {
    const exists = await userModel.findOne({ email });
    if (exists) return res.json({ success: false, message: "User already exists." });

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Invalid email format." });
    }

    if (!password || password.length < 8) {
      return res.json({ success: false, message: "Password must be at least 8 characters." });
    }

    if (!pin || pin.length !== 4) {
      return res.json({ success: false, message: "PIN must be 4 digits." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const hashedPin = await bcrypt.hash(pin, salt);

    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
      pin: hashedPin,
    });

    const savedUser = await newUser.save();
    const token = createToken(savedUser._id);
    res.json({ success: true, token });
  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Error during registration" });
  }
};

export { loginUser, loginUserWithPIN, registerUser };
