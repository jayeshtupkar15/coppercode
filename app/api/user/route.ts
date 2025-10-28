import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/User";
import { connectDB } from "@/lib/mongodb";
import { writeFileSync, mkdirSync, existsSync } from "fs";

export async function POST(req: Request) {
  try {
    await connectDB();
    const { name, email, password } = await req.json();

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    return NextResponse.json({ message: "User created", user });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");
  const user = await User.findOne({ email });
  return NextResponse.json(user);
}

export async function PATCH(req: Request) {
  try {
    await connectDB();

    const formData = await req.formData();
    const email = formData.get("email") as string;
    const file = formData.get("file") as File;

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${Date.now()}_${file.name}`;

    if (!existsSync("public/uploads")) mkdirSync("public/uploads");
    writeFileSync(`public/uploads/${fileName}`, buffer);

    const updated = await User.findOneAndUpdate(
      { email },
      { profilePic: `/uploads/${fileName}` },
      { new: true }
    );

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
