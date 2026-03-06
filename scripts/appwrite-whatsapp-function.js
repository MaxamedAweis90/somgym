import fetch from 'node-fetch';

/**
 * 🏋️‍♂️ SOMGYM Appwrite Cloud Function
 * 
 * Trigger: `databases.somgym_db.collections.members.documents.create`
 * Purpose: This function fires immediately after a new Member is successfully registered
 *          and paid. It automatically contacts the WhatsApp API to send the member
 *          their digital gym-pass and a link to their goal-specific motivation group.
 */

export default async function({ req, res, log, error }) {
    
    // Validate trigger context
    if (!req.bodyRaw) {
        // Fallback for testing execution manually
        return res.send("SOMGYM WhatsApp Function Active.");
    }

    const memberDocument = typeof req.bodyRaw === 'string' ? JSON.parse(req.bodyRaw) : req.bodyRaw;
    log(`🏃‍♂️ New Member Detected! ID: ${memberDocument.userId}. Triggering WhatsApp Sequence...`);

    const WHATSAPP_API_TOKEN = process.env.WHATSAPP_API_TOKEN;
    const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;

    // Simulate goal-specific private WhatsApp groups
    const GYM_GROUPS = {
        'WEIGHT_LOSS': 'https://chat.whatsapp.com/BlueWeightLossCode123',
        'MUSCLE_GAIN': 'https://chat.whatsapp.com/RedMuscleGainCode456',
        'MAINTENANCE': 'https://chat.whatsapp.com/GreenMaintenanceCode789',
    };

    const targetPhone = memberDocument.phone || "+1234567890"; // Using dummy number if null
    const groupLink = GYM_GROUPS[memberDocument.goal] || GYM_GROUPS['MAINTENANCE'];

    const messagePayload = {
        messaging_product: "whatsapp",
        to: targetPhone.replace('+', ''), // WhatsApp Cloud API requires number without +
        type: "template",
        template: {
            name: "somgym_welcome_flow",
            language: { code: "en_US" },
            components: [
                {
                    type: "body",
                    parameters: [
                        { type: "text", text: memberDocument.name || "Athlete" },
                        { type: "text", text: groupLink }
                    ]
                }
            ]
        }
    };

    try {
        const wbResponse = await fetch(`https://graph.facebook.com/v17.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${WHATSAPP_API_TOKEN}`
            },
            body: JSON.stringify(messagePayload)
        });

        const wbData = await wbResponse.json();

        if (wbResponse.ok) {
            log(`✅ WhatsApp Welcome sent to ${targetPhone} with link: ${groupLink}`);
            
            // Optionally: Update member document to `whatsappConnected: true` via Appwrite Database
            return res.json({ success: true, message_id: wbData.messages[0].id });
        } else {
            error(`❌ WhatsApp API Error: ${JSON.stringify(wbData)}`);
            return res.json({ success: false, error: wbData });
        }
    } catch (err) {
        error(`❌ Server Function Error: ${err.message}`);
        return res.json({ success: false, error: err.message });
    }
}
