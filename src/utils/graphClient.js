
import "isomorphic-fetch";
import { Client } from "@microsoft/microsoft-graph-client";
import { ClientSecretCredential } from "@azure/identity";

let graphClient = null;

/**
 * Initialize and get the Microsoft Graph Client
 * @returns {Client} The Microsoft Graph Client instance
 */
export const getGraphClient = () => {
    if (graphClient) {
        return graphClient;
    }

    const tenantId = process.env.AZURE_TENANT_ID;
    const clientId = process.env.AZURE_CLIENT_ID;
    const clientSecret = process.env.AZURE_CLIENT_SECRET;

    if (!tenantId || !clientId || !clientSecret) {
        throw new Error(
            "Azure credentials (AZURE_TENANT_ID, AZURE_CLIENT_ID, AZURE_CLIENT_SECRET) are missing."
        );
    }

    const credential = new ClientSecretCredential(
        tenantId,
        clientId,
        clientSecret
    );

    const authProvider = async (callback) => {
        try {
            const token = await credential.getToken("https://graph.microsoft.com/.default");
            callback(null, token.token);
        } catch (error) {
            callback(error, null);
        }
    };

    graphClient = Client.init({
        authProvider,
    });

    return graphClient;
};

/**
 * Send an email using Microsoft Graph API
 * @param {Object} params
 * @param {string} params.subject - Email subject
 * @param {string} params.content - Email HTML content
 * @param {string[]} params.toRecipients - Array of recipient email addresses
 * @returns {Promise<void>}
 */
export const sendGraphMail = async ({ subject, content, toRecipients, replyTo }) => {
    const client = getGraphClient();
    const senderAddress = process.env.EMAIL_SENDER_ADDRESS;

    if (!senderAddress) {
        throw new Error("EMAIL_SENDER_ADDRESS is missing in environment variables.");
    }

    const message = {
        subject: subject,
        body: {
            contentType: "HTML",
            content: content,
        },
        toRecipients: toRecipients.map((email) => ({
            emailAddress: {
                address: email,
            },
        })),
    };

    if (replyTo) {
        message.replyTo = [
            {
                emailAddress: {
                    address: replyTo
                }
            }
        ];
    }

    // Note: /users/{id}/sendMail is the endpoint. 
    // We use the senderAddress as the user identifier.
    // This requires the app to have Mail.Send permissions for that user 
    // or Mail.Send application permission to send as any user.
    await client.api(`/users/${senderAddress}/sendMail`)
        .post({ message });
};
