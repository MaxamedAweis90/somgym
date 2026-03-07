import { Client, Users, Databases, ID } from "node-appwrite";
import { NextResponse } from "next/server";

const client = new Client()
  .setEndpoint(process.env.APPWRITE_ENDPOINT || "")
  .setProject(process.env.APPWRITE_PROJECT_ID || "")
  .setKey(process.env.APPWRITE_API_KEY || ""); // Server Key required to create users

const users = new Users(client);
const databases = new Databases(client);

const DATABASE_ID = "somgym_db";
const USERS_COLLECTION = "users";

export async function POST(req: Request) {
  try {
    const { name, email, phone, password, targetRole, requesterRole } = await req.json();

    // 1. Validate Admin Authorization
    if (requesterRole !== "MAIN_ADMIN" && requesterRole !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized. Only Owners and Admins can create staff." }, { status: 403 });
    }

    if (requesterRole === "ADMIN" && targetRole === "ADMIN") {
       return NextResponse.json({ error: "Only the Main Admin can create other Admin accounts." }, { status: 403 });
    }

    // 2. Create the Auth Identity securely
    const newAuthUser = await users.create(
      ID.unique(),
      email,
      phone || undefined,
      password,
      name
    );

    // 3. Immediately map to Database
    await databases.createDocument(
      DATABASE_ID,
      USERS_COLLECTION,
      newAuthUser.$id,
      {
        userId: newAuthUser.$id,
        role: targetRole,
        name: name,
        email: email,
        phone: phone || null
      }
    );

    return NextResponse.json({ success: true, userId: newAuthUser.$id });

  } catch (error: any) {
    console.error("API Error creating staff:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
