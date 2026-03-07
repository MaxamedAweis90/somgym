import { Client, Users, Databases, ID } from 'node-appwrite';
import dotenv from 'dotenv';

dotenv.config();

// Ensure these environment variables are loaded:
// APPWRITE_ENDPOINT="https://cloud.appwrite.io/v1"
// APPWRITE_PROJECT_ID="your_project_id"
// APPWRITE_API_KEY="your_secret_api_key_with_full_access"

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

const databases = new Databases(client);

// Choose a consistent Database ID
const DATABASE_ID = 'somgym_db';

async function setupSchema() {
    console.log("🏋️‍♂️ Starting SOMGYM Appwrite Schema Setup...");

    const forceReset = process.argv.includes('--force');

    try {
        if (forceReset) {
            console.log("⚠️ Force reset enabled. Deleting existing database...");
            try {
                await databases.delete(DATABASE_ID);
                console.log("♻️ Database deleted.");
                await new Promise(resolve => setTimeout(resolve, 2000)); // Wait for deletion
            } catch (delErr) {
                // Ignore if it doesn't exist
            }
        }

        // 1. Create Database
        await databases.create(DATABASE_ID, 'SOMGYM Main Database');
        console.log("✅ Database created.");
    } catch (e) {
        if (e.code === 409) console.log("⚠️ Database already exists.");
        else throw e;
    }

    // 2. Setup Collections
    const collectionsConfig = [
        {
            id: 'users',
            name: 'Users (Profiles)',
            attributes: [
                { type: 'string', key: 'userId', size: 255, required: true },
                { 
                    type: 'enum', 
                    key: 'role', 
                    elements: ['MAIN_ADMIN', 'ADMIN', 'DESK', 'TRAINER', 'MEMBER'], 
                    required: true 
                },
                { type: 'string', key: 'name', size: 255, required: true },
                { type: 'string', key: 'email', size: 255, required: false },
                { type: 'string', key: 'phone', size: 20, required: false },
             ],
             indexes: [
                { key: 'roleIndex', type: 'key', attributes: ['role'] },
                { key: 'userIdIndex', type: 'key', attributes: ['userId'] }
             ]
        },
        {
            id: 'members',
            name: 'Members Tracking',
            attributes: [
                { type: 'string', key: 'userId', size: 255, required: true }, // FK to users
                { 
                    type: 'enum', 
                    key: 'goal', 
                    elements: ['WEIGHT_LOSS', 'MUSCLE_GAIN', 'MAINTENANCE'], 
                    required: true 
                },
                { type: 'string', key: 'trainerId', size: 255, required: false }, // Assigned trainer
                { type: 'boolean', key: 'whatsappConnected', required: false, default: false },
                { 
                    type: 'enum', 
                    key: 'membershipStatus', 
                    elements: ['ACTIVE', 'EXPIRED', 'PENDING'], 
                    required: true 
                }
            ],
            indexes: [
                { key: 'userIdIndex', type: 'key', attributes: ['userId'] }
            ]
        },
        {
            id: 'visits',
            name: 'Live Gym Visits',
            attributes: [
                { type: 'string', key: 'memberId', size: 255, required: true },
                { type: 'datetime', key: 'timestamp', required: true },
                { 
                    type: 'enum', 
                    key: 'status', 
                    elements: ['CHECK_IN', 'CHECK_OUT'], 
                    required: true 
                }
            ]
        }
    ];

    for (let schema of collectionsConfig) {
        try {
            await databases.createCollection(
                DATABASE_ID, 
                schema.id, 
                schema.name, 
                // Document-level permissions will be mapped later
            );
            console.log(`✅ Collection [${schema.id}] created.`);

            // Wait a bit to ensure collection creation registers before adding attributes
            await new Promise(resolve => setTimeout(resolve, 1500));

            for (let attr of schema.attributes) {
                if (attr.type === 'string') {
                    await databases.createStringAttribute(DATABASE_ID, schema.id, attr.key, attr.size, attr.required, attr.default);
                } else if (attr.type === 'boolean') {
                    await databases.createBooleanAttribute(DATABASE_ID, schema.id, attr.key, attr.required, attr.default);
                } else if (attr.type === 'datetime') {
                    await databases.createDatetimeAttribute(DATABASE_ID, schema.id, attr.key, attr.required);
                } else if (attr.type === 'enum') {
                    // signature: createEnumAttribute(databaseId, collectionId, key, elements, required, default, array)
                    await databases.createEnumAttribute(DATABASE_ID, schema.id, attr.key, attr.elements, attr.required);
                }
                console.log(`  ➕ Added attribute [${attr.key}] to [${schema.id}]`);
                await new Promise(resolve => setTimeout(resolve, 500)); // Rate limit buffer
            }

            if (schema.indexes) {
                for (let index of schema.indexes) {
                    await databases.createIndex(DATABASE_ID, schema.id, index.key, index.type, index.attributes);
                    console.log(`  ➕ Added index [${index.key}] to [${schema.id}]`);
                }
            }

        } catch (e) {
            if (e.code === 409) {
                console.log(`⚠️ Collection [${schema.id}] already exists.`);
            } else {
                console.error(`❌ Error in collection [${schema.id}]:`, e);
            }
        }
    }

    console.log("🎉 Schema complete! Ready for SOMGYM Logic.");
}

setupSchema();
