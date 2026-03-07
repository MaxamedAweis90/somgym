import { Client, Users, Databases } from 'node-appwrite';
import dotenv from 'dotenv';
dotenv.config();

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

const users = new Users(client);
const databases = new Databases(client);

async function checkStatus() {
    console.log("--- 🔐 APPWRITE AUTH USERS ---");
    const authUsers = await users.list();
    authUsers.users.forEach(u => {
        console.log(`Auth ID: ${u.$id} | Email: ${u.email || 'N/A'} | Phone: ${u.phone || 'N/A'} | Name: ${u.name || 'N/A'}`);
    });

    console.log("\n--- 🗄️ DATABASE 'users' COLLECTION ---");
    const dbUsers = await databases.listDocuments('somgym_db', 'users');
    if (dbUsers.documents.length === 0) {
        console.log("No users found in database.");
    }
    dbUsers.documents.forEach(doc => {
        console.log(`Doc ID: ${doc.$id} | userId: ${doc.userId} | Role: ${doc.role} | Name: ${doc.name}`);
    });
}

checkStatus();
