import { Client, Account, Databases, Functions } from 'appwrite';

const client = new Client();

client
    .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1')
    .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || 'somgym_project_id');

export const account = new Account(client);
export const databases = new Databases(client);
export const functions = new Functions(client);

// Helper for Realtime subscriptions
export const subscribeToCollection = (
    databaseId: string, 
    collectionId: string, 
    callback: (response: any) => void
) => {
    return client.subscribe(
        `databases.${databaseId}.collections.${collectionId}.documents`,
        callback
    );
};

export default client;
