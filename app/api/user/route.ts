import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { promises as fs } from "fs";

export async function GET() {
  await connectDB();
  const user = await User.findOne(); // Replace with user auth later
  return NextResponse.json({ user });
}

export async function PATCH(req: Request) {
  await connectDB();
  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  }

  // Convert file to base64
  const buffer = Buffer.from(await file.arrayBuffer());
  const base64Image = `data:${file.type};base64,${buffer.toString("base64")}`;

  // Update profilePic field
  const user = await User.findOneAndUpdate(
    {},
    { profilePic: base64Image },
    { new: true }
  );

  return NextResponse.json({ user });
}
