import { Client, Databases, ID } from 'node-appwrite';
import dotenv from 'dotenv';

dotenv.config();

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

const databases = new Databases(client);

const DATABASE_ID = 'somgym_db';

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

/**
 * Adds a new collection safely (skips if already exists).
 */
async function addCollection(id, name, attributes = [], indexes = []) {
    try {
        await databases.createCollection(DATABASE_ID, id, name);
        console.log(`✅ Collection [${id}] created.`);
    } catch (e) {
        if (e.code === 409) { console.log(`⚠️  Collection [${id}] already exists, skipping creation.`); }
        else throw e;
    }

    await sleep(1500);

    for (const attr of attributes) {
        try {
            if (attr.type === 'string') {
                await databases.createStringAttribute(DATABASE_ID, id, attr.key, attr.size, attr.required, attr.default ?? null);
            } else if (attr.type === 'boolean') {
                await databases.createBooleanAttribute(DATABASE_ID, id, attr.key, attr.required, attr.default ?? null);
            } else if (attr.type === 'datetime') {
                await databases.createDatetimeAttribute(DATABASE_ID, id, attr.key, attr.required);
            } else if (attr.type === 'integer') {
                await databases.createIntegerAttribute(DATABASE_ID, id, attr.key, attr.required, attr.min ?? null, attr.max ?? null, attr.default ?? null);
            } else if (attr.type === 'float') {
                await databases.createFloatAttribute(DATABASE_ID, id, attr.key, attr.required, attr.min ?? null, attr.max ?? null, attr.default ?? null);
            } else if (attr.type === 'enum') {
                await databases.createEnumAttribute(DATABASE_ID, id, attr.key, attr.elements, attr.required);
            }
            console.log(`  ➕ Attribute [${attr.key}]`);
            await sleep(600);
        } catch (e) {
            if (e.code === 409) console.log(`  ⚠️  Attribute [${attr.key}] already exists.`);
            else console.error(`  ❌ Attribute [${attr.key}]:`, e.message);
        }
    }

    for (const index of indexes) {
        try {
            await databases.createIndex(DATABASE_ID, id, index.key, index.type, index.attributes);
            console.log(`  🔑 Index [${index.key}]`);
            await sleep(600);
        } catch (e) {
            if (e.code === 409) console.log(`  ⚠️  Index [${index.key}] already exists.`);
            else console.error(`  ❌ Index [${index.key}]:`, e.message);
        }
    }
}

async function runMigration() {
    console.log('🏋️  SOMGYM Schema Migration v2\n');

    // ── NEW: payments collection ──────────────────────────────────────────────
    await addCollection('payments', 'Payment Records', [
        { type: 'string',   key: 'memberId',   size: 255, required: true },
        { type: 'string',   key: 'verifiedBy', size: 255, required: false }, // desk user ID
        { type: 'float',    key: 'amount',     required: true },
        { type: 'enum',     key: 'method', elements: ['CASH', 'CARD', 'TRANSFER'], required: true },
        { type: 'string',   key: 'note',       size: 500, required: false },
        { type: 'datetime', key: 'paidAt',     required: true },
    ], [
        { key: 'memberIdIdx', type: 'key', attributes: ['memberId'] },
        { key: 'paidAtIdx',   type: 'key', attributes: ['paidAt'] },
    ]);

    // ── NEW: schedules collection ─────────────────────────────────────────────
    await addCollection('schedules', 'Trainer Schedules', [
        { type: 'string', key: 'memberId',   size: 255, required: true },
        { type: 'string', key: 'trainerId',  size: 255, required: true },
        { type: 'enum',   key: 'dayOfWeek',  elements: ['MON','TUE','WED','THU','FRI','SAT','SUN'], required: true },
        { type: 'string', key: 'startTime',  size: 10,  required: true },  // "09:00"
        { type: 'string', key: 'exerciseName', size: 255, required: true },
        { type: 'string', key: 'note',       size: 500, required: false },
        { type: 'integer', key: 'sets',      required: false },
        { type: 'integer', key: 'reps',      required: false },
        { type: 'integer', key: 'durationMin', required: false },
    ], [
        { key: 'memberIdIdx',  type: 'key', attributes: ['memberId'] },
        { key: 'trainerIdIdx', type: 'key', attributes: ['trainerId'] },
    ]);

    // ── NEW: milestones collection ────────────────────────────────────────────
    await addCollection('milestones', 'Member Milestones', [
        { type: 'string',  key: 'memberId',      size: 255, required: true },
        { type: 'float',   key: 'weightKg',      required: true },
        { type: 'float',   key: 'bodyFatPct',    required: false },
        { type: 'string',  key: 'note',          size: 500, required: false },
        { type: 'datetime', key: 'recordedAt',   required: true },
    ], [
        { key: 'memberIdIdx',    type: 'key', attributes: ['memberId'] },
        { key: 'recordedAtIdx',  type: 'key', attributes: ['recordedAt'] },
    ]);

    // ── PATCH: add new fields to existing members collection ──────────────────
    console.log('\n📝 Patching [members] collection...');
    const memberPatches = [
        { type: 'datetime', key: 'startDate',      required: false },
        { type: 'datetime', key: 'endDate',        required: false },
        { type: 'enum',     key: 'membershipType', elements: ['MONTHLY','QUARTERLY','ANNUAL'], required: false },
    ];
    for (const attr of memberPatches) {
        try {
            if (attr.type === 'enum') {
                await databases.createEnumAttribute(DATABASE_ID, 'members', attr.key, attr.elements, attr.required);
            } else if (attr.type === 'datetime') {
                await databases.createDatetimeAttribute(DATABASE_ID, 'members', attr.key, attr.required);
            }
            console.log(`  ➕ members.[${attr.key}]`);
            await sleep(700);
        } catch (e) {
            if (e.code === 409) console.log(`  ⚠️  members.[${attr.key}] already exists.`);
            else console.error(`  ❌ members.[${attr.key}]:`, e.message);
        }
    }

    // ── PATCH: add phoneIndex to users collection ─────────────────────────────
    console.log('\n📝 Adding phoneIndex to [users]...');
    try {
        await databases.createIndex(DATABASE_ID, 'users', 'phoneIndex', 'key', ['phone']);
        console.log('  🔑 phoneIndex added.');
    } catch (e) {
        if (e.code === 409) console.log('  ⚠️  phoneIndex already exists.');
        else console.error('  ❌ phoneIndex:', e.message);
    }

    console.log('\n🎉 Migration v2 complete!');
}

runMigration();
