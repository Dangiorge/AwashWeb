import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    await connectDB();
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return new Response("Missing fields", { status: 400 });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return new Response("Email already in use", { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashed,
    });

    return new Response("User created", { status: 201 });
  } catch (error) {
    console.error(error);
    return new Response("Server error", { status: 500 });
  }
}
