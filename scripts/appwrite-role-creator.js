import { Client, Users, Databases, ID } from 'node-appwrite';
import dotenv from 'dotenv';

dotenv.config();

/**
 * 🏋️‍♂️ SOMGYM Role-Based User Creation Helper
 * 
 * This script runs securely on a Node Appwrite Function or custom backend.
 * It simulates how an "OWNER" or "MAIN_ADMIN" can create downstream staff,
 * verifying the permission level before using the privileged Server Auth key.
 */

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

const users = new Users(client);
const databases = new Databases(client);

const DATABASE_ID = 'somgym_db';
const USERS_COLLECTION = 'users';

const ROLE_PERMISSIONS = {
    // The role on the left can create the roles in its array
    'MAIN_ADMIN': ['ADMIN', 'DESK', 'TRAINER', 'MEMBER'],
    'ADMIN': ['DESK', 'TRAINER', 'MEMBER'],       // ADMIN = Gym Owner
    'DESK': ['MEMBER'],                           // Desk = Front Lobby
    'TRAINER': [],                                // Trainers only manage, cannot create staff
    'MEMBER': []                                  // Members can't create anyone
};

export async function createStaffMember(requesterUserId, targetRole, newUserData) {
    try {
        // 1. Fetch requester's true role from Database
        // This validates if the user trying to create someone has privileges
        const requesterDoc = await databases.getDocument(DATABASE_ID, USERS_COLLECTION, requesterUserId);
        const requesterRole = requesterDoc.role;

        // 2. Validate Permissions Structure
        if (!ROLE_PERMISSIONS[requesterRole]?.includes(targetRole)) {
            throw new Error(`🚫 ERROR: A user with role [${requesterRole}] cannot create a [${targetRole}] account.`);
        }

        console.log(`✅ Authorization passed: [${requesterRole}] creating a [${targetRole}].`);

        // 3. Create real Auth user via Appwrite Server API
        const newAuthUser = await users.create(
            ID.unique(),
            newUserData.email,
            newUserData.phone,
            newUserData.password, // Optional temp password
            newUserData.name
        );

        // 4. Record to explicit Users Database mappings
        await databases.createDocument(
            DATABASE_ID, 
            USERS_COLLECTION, 
            newAuthUser.$id, // Sync Document ID to Auth ID
            {
                userId: newAuthUser.$id,
                role: targetRole,
                name: newUserData.name,
                email: newUserData.email,
                phone: newUserData.phone
            }
        );

        console.log(`🎉 Success! New [${targetRole}] account created for ${newUserData.name}.`);
        return newAuthUser;

    } catch (error) {
        console.error("❌ User Creation Failed:", error.message);
        throw error;
    }
}

// ==============
// Example Usage
// ==============
/*
createStaffMember("requester_auth_uuid_owner_1", "DESK", {
    name: "Front Desk Sarah",
    email: "sarah@somgym.com",
    phone: "+1234567890",
    password: "TempPassword123"
});

createStaffMember("requester_auth_uuid_desk_1", "MEMBER", {
    name: "New Client Mike",
    email: "mike@example.com",
    goal: "WEIGHT_LOSS"
});
*/
