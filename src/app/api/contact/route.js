import { NextResponse } from "next/server";
import { sendGraphMail } from "@/utils/graphClient";

export async function POST(request) {
    try {
        const { firstName, lastName, email, mobile, subject, message } = await request.json();

        // Admin Notification Email Content
        const adminMailSubject = `New Contact Form Submission: ${subject}`;
        const adminMailContent = `
            <h3>New Contact Form Submission</h3>
            <p><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Mobile:</strong> ${mobile}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
        `;

        // User Confirmation Email Content
        const userMailSubject = `Confirmation: We received your message - ${subject}`;
        const userMailContent = `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <h2 style="color: #007bff;">Hello ${firstName},</h2>
                <p>Thank you for reaching out to <strong>enfycon</strong>!</p>
                <p>We have received your message regarding <strong>"${subject}"</strong> and our team is already looking into it.</p>
                <p>You can expect a response from us within the next 24-48 hours.</p>
                <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
                <p style="font-size: 14px; color: #777;">
                    Best regards,<br />
                    <strong>enfycon Team</strong>
                </p>
            </div>
        `;

        const adminEmail = process.env.EMAIL_SENDER_ADDRESS;

        // Check for necessary environment variables
        if (!process.env.AZURE_TENANT_ID || !process.env.AZURE_CLIENT_ID || !process.env.AZURE_CLIENT_SECRET || !adminEmail) {
            console.log("\x1b[33m%s\x1b[0m", "--- Contact Form Configuration Missing ---");
            console.log("Credentials missing. Please check .env file for Azure and Email settings.");
            console.log("\x1b[33m%s\x1b[0m", "------------------------------------------");

            return NextResponse.json({
                success: false,
                error: "Server configuration error: Missing email credentials."
            }, { status: 500 });
        }

        // Send both emails using Microsoft Graph
        await Promise.all([
            sendGraphMail({
                subject: adminMailSubject,
                content: adminMailContent,
                toRecipients: [adminEmail] // Send admin notification to the sender address (or distinct admin address if preferred)
            }),
            sendGraphMail({
                subject: userMailSubject,
                content: userMailContent,
                toRecipients: [email]
            })
        ]);

        return NextResponse.json({ success: true, message: "Emails sent successfully!" });
    } catch (error) {
        console.error("Error sending email via Graph API:", error);
        return NextResponse.json({ success: false, error: "Failed to send email." }, { status: 500 });
    }
}
