import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { asyncWrapper } from "../../common/utils";
import User from "./auth.schema.js";
import { getOrThrowKey } from "../../config/config.js";

//User signUp route
export const signUp = asyncWrapper(async (req, res) => {
  const { name, email, password } = req.body;

  //Check if user exists already
  const existingUser = await User.findOne({ email });

  if (existingUser)
    return res.status(400).json({
      success: false,
      message: "User with this email already exists",
    });

  //Hash the user password
  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(password, salt);

  //Create a new user
  const newUser = new User({
    name,
    email,
    password: hashPassword,
  });

  await newUser.save();

  //Generate a token for each session
  const token = jwt.sign({ id: newUser._id }, getOrThrowKey("JWT_SECRET"), {
    expiresIn: "1d",
  });

  //Return user data
  return res.status(201).json({
    success: true,
    message: "User created successfully✅",
    data: {
      user: {
        token,
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    },
  });
});
