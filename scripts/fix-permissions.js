import { Client, Databases, Permission, Role } from 'node-appwrite';
import dotenv from 'dotenv';
dotenv.config();

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

const databases = new Databases(client);

async function fixPermissions() {
    console.log("🔓 Applying Public Client Read/Write Permissions to Collections...");
    try {
        await databases.updateCollection(
            'somgym_db', 
            'users', 
            'Users (Profiles)',
            [
                Permission.read(Role.any()),
                Permission.write(Role.users())
            ]
        );
        console.log("✅ Fixed permissions for [users] collection");

        await databases.updateCollection(
            'somgym_db', 
            'members', 
            'Members Tracking',
            [
                Permission.read(Role.any()),
                Permission.write(Role.users())
            ]
        );
        console.log("✅ Fixed permissions for [members] collection");

        await databases.updateCollection(
            'somgym_db', 
            'visits', 
            'Live Gym Visits',
            [
                Permission.read(Role.any()),
                Permission.write(Role.users())
            ]
        );
        console.log("✅ Fixed permissions for [visits] collection");

    } catch (e) {
        console.error("❌ Failed to update permissions:", e.message);
    }
}

fixPermissions();
