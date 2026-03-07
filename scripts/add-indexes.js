import { Client, Databases } from 'node-appwrite';
import dotenv from 'dotenv';
dotenv.config();

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

const databases = new Databases(client);
const DB = 'somgym_db';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const indexes = [
    { col: 'payments',  key: 'memberIdIdx',  attrs: ['memberId'] },
    { col: 'payments',  key: 'paidAtIdx',    attrs: ['paidAt'] },
    { col: 'schedules', key: 'memberIdIdx',  attrs: ['memberId'] },
    { col: 'schedules', key: 'trainerIdIdx', attrs: ['trainerId'] },
    { col: 'milestones',key: 'memberIdIdx',  attrs: ['memberId'] },
    { col: 'milestones',key: 'recordedAtIdx',attrs: ['recordedAt'] },
];

console.log('🔑 Creating indexes...');
for (const idx of indexes) {
    try {
        await databases.createIndex(DB, idx.col, idx.key, 'key', idx.attrs);
        console.log(`  ✅ ${idx.col}.${idx.key}`);
    } catch(e) {
        if (e.code === 409) console.log(`  ⚠️  ${idx.col}.${idx.key} already exists`);
        else console.error(`  ❌ ${idx.col}.${idx.key}: ${e.message}`);
    }
    await sleep(800);
}
console.log('Done!');
