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
    const { name, phone, password, goal } = await req.json();

    // In a real production app, you might also require sending `requesterId` 
    // to double-check their role on backend before allowing member creation.

    // 1. Create the Auth Identity securely (Phone is required for Athlete OTP login)
    const newAuthUser = await users.create(
      ID.unique(),
      undefined, // no email for basic members yet
      phone,
      password,
      name
    );

    // 2. Immediately map to Database -> Users collection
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

    // 3. Immediately map to Database -> Members collection for goal tracking
    await databases.createDocument(
      DATABASE_ID,
      'members',
      newAuthUser.$id,
      {
        userId: newAuthUser.$id,
        goal: goal,
        membershipStatus: 'ACTIVE',
        whatsappConnected: false
      }
    );

    // NOTE: This is where we would trigger the WhatsApp Cloud API integration
    // to send them a welcome message confirming their profile creation!

    return NextResponse.json({ success: true, userId: newAuthUser.$id });

  } catch (error: any) {
    console.error("API Error creating member:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
