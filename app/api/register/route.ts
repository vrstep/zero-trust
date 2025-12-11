// app/api/register/route.ts
import { NextResponse } from "next/server";
import { addUser, findUserByEmail } from "@/lib/db";
import { v4 as uuidv4 } from "uuid"; // We will generate random IDs

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!email || !password || !name) {
      return NextResponse.json({ message: "Missing fields" }, { status: 400 });
    }

    // 1. Check if user already exists
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return NextResponse.json({ message: "User already exists" }, { status: 409 });
    }

    // 2. Create new user object
    // Default role is 'user' (Zero Trust: Least Privilege)
    const newUser = {
      id: uuidv4(), // Generate unique ID
      name,
      email,
      password, // In a real app, you would hash this with bcrypt!
      role: "user", 
    };

    // 3. Save to "Database"
    addUser(newUser);

    return NextResponse.json({ message: "User created successfully" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}