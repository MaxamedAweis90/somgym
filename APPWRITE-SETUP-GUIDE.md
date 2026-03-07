# 🛠️ SOMGYM: Appwrite & WhatsApp Setup Guide

This guide will walk you through the manual steps required to connect your Next.js (Vinext) frontend to your Appwrite backend and configure the automated WhatsApp messaging system.

---

## 🏗️ Step 1: Create Your Appwrite Project

1. **Sign in** to your [Appwrite Cloud Console](https://cloud.appwrite.io) (or your self-hosted instance).
2. Click **Create Project**.
3. Name the project **"SOMGYM"** and click **Create**.
4. In the Project Dashboard, scroll down to find your **Project ID** and **API Endpoint** (usually `https://cloud.appwrite.io/v1`).
5. Copy these values into a new `.env.local` file at the root of your `somgym` folder:
   ```env
   NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
   NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_project_id_here
   ```

---

## 🔑 Step 2: Generate a Server API Key (For Backend Scripts)

Your frontend uses the standard endpoint/projectId, but the Node.js scripts in the `scripts/` folder (like the Role Creator and Schema builder) need **Admin Access**.

1. In your Appwrite Console, navigate to the **Overview** page.
2. Scroll to the bottom and click **View API Keys** (or go to **Settings > API Keys**).
3. Click **Create API Key**.
4. Name it `"SOMGYM Server Key"`.
5. Under **Scopes**, you MUST check the following boxes to allow the scripts to run:
   - `users.read`
   - `users.write`
   - `databases.read`
   - `databases.write`
   - `collections.read`
   - `collections.write`
   - `attributes.read`
   - `attributes.write`
   - `indexes.read`
   - `indexes.write`
   - `documents.read`
   - `documents.write`
6. Click **Generate** and copy the secret key.
7. Add this to your `.env` file (this is for your Node scripts, NOT the Next.js `.env.local` frontend file, though you can keep them together if you are careful not to prefix this with `NEXT_PUBLIC_`):
   ```env
   APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
   APPWRITE_PROJECT_ID=your_project_id_here
   APPWRITE_API_KEY=your_secret_server_key_here
   ```

---

## 🗄️ Step 3: Run the Automated Schema Script

Now that you have your `.env` variables set up, you can automatically build the databases and collections.

1. Open a new terminal in your `somgym` root folder.
2. Run the script:
   ```bash
   node scripts/appwrite-schema.js
   ```
3. Look at your terminal output. You should see success messages indicating `somgym_db`, `users`, `members`, and `visits` tables have been created with all their columns (attributes) mapped!

---

## 📱 Step 4: WhatsApp Cloud API Configuration

To trigger WhatsApp messages (e.g., when a user checks in or registers), you must hook up the Facebook/Meta Developer portal.

1. Go to the [Meta Developer Portal](https://developers.facebook.com/).
2. Click **My Apps** > **Create App** > **Other** > **Business**.
3. Scroll down in your app dashboard to add **WhatsApp** and click **Set Up**.
4. You will be provided with a **Temporary Access Token** and a **Phone Number ID**.
5. Add these to your `.env` file:
   ```env
   WHATSAPP_API_TOKEN=your_facebook_temporary_token
   WHATSAPP_PHONE_NUMBER_ID=your_test_phone_number_id
   ```
6. _Note: You must verify destination phone numbers in the Meta console if you are using the free Sandbox testing account before it will successfully send a message._

---

## ☁️ Step 5: Deploy the Appwrite Function (WhatsApp Trigger)

The script `scripts/appwrite-whatsapp-function.js` is meant to be hosted directly inside Appwrite, not run locally on your machine.

1. Go to your Appwrite Console and click on **Functions** in the left sidebar.
2. Click **Create Function**. Name it `"Trigger WhatsApp Welcome"`. Choose **Node.js 20.0** (or higher) as the runtime.
3. In the Function settings, find the **Events** section.
4. Add the following Event to trigger the function automatically whenever a new row is added to the `members` database:
   ```text
   databases.somgym_db.collections.members.documents.*.creategit
   ```
5. Click **Variables** in the function settings and add your WhatsApp `.env` secrets:
   - `WHATSAPP_API_TOKEN`
   - `WHATSAPP_PHONE_NUMBER_ID`
6. Deploy the code from `scripts/appwrite-whatsapp-function.js` into this Appwrite Function.

---

## 🛡️ Step 6: Security and Authentication (Frontend)

1. Go to **Auth > Settings** in your Appwrite Console.
2. Enable **Email/Password** authentication.
3. Enable **Phone (SMS)** and configure it (Appwrite supports Twilio, Vonage, etc., natively).
4. Enable **OAuth2** (Google) if you plan on using the "Continue with Google" button. You will need a Google Cloud Platform Client ID and Secret to configure this.

You are now fully connected! Any operations on the frontend will map exactly to the schema you generated in Step 3!
