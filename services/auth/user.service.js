import User from "../../models/auth/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET){
throw new Error("JWT_SECRET is not defined in env");
}

//register user
export const registerUser = async (userData) => {
  const { name, email, password, role } = userData;

  //check existing user
  const existingUser = await User.findOne({ email });
  if (existingUser){
throw new Error("User already exists")
  }
  //hashed password(for security)
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role:role||"guest",
  });
  return user;
};

//login user
export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user){
throw new Error("Invalid email or password");
  }

  //check password match
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch){
 throw new Error("Invalid email or password");
  }

  //token
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: "1d",
  });
  return { user, token };
};
