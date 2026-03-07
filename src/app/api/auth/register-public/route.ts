import { Client, Users, Databases, ID } from "node-appwrite";
import { NextResponse } from "next/server";

const client = new Client()
  .setEndpoint(process.env.APPWRITE_ENDPOINT || "")
  .setProject(process.env.APPWRITE_PROJECT_ID || "")
  .setKey(process.env.APPWRITE_API_KEY || ""); 

const users = new Users(client);
const databases = new Databases(client);

const DATABASE_ID = "somgym_db";

export async function POST(req: Request) {
  try {
    const { name, phone, goal, email } = await req.json();

    // 1. Create the Auth Identity securely with default password
    // Athletes log in via Phone and this password (which they can change)
    const newAuthUser = await users.create(
      ID.unique(),
      email || undefined,
      phone,
      "somgym123",
      name
    );

    // 2. Map to Database -> Users collection
    await databases.createDocument(
      DATABASE_ID,
      'users',
      newAuthUser.$id,
      {
        userId: newAuthUser.$id,
        role: 'MEMBER',
        name: name,
        phone: phone
      }
    );

    // 3. Map to Database -> Members collection with PENDING status
    await databases.createDocument(
      DATABASE_ID,
      'members',
      newAuthUser.$id,
      {
        userId: newAuthUser.$id,
        goal: goal,
        membershipStatus: 'PENDING',
        whatsappConnected: false
      }
    );

    return NextResponse.json({ success: true, userId: newAuthUser.$id });

  } catch (error: any) {
    console.error("Public Registration API Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
