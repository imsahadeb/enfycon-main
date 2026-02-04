import { NextResponse } from "next/server";
import { sendGraphMail } from "@/utils/graphClient";
import siteConfig from "@/config/siteConfig";
import { footerData } from "@/data/footerData";

const MAX_NAME_LENGTH = 100;
const MAX_SUBJECT_LENGTH = 160;
const MAX_MESSAGE_LENGTH = 5000;
const MAX_PHONE_LENGTH = 30;

const normalize = (value) => String(value ?? "").trim();

const escapeHtml = (value) =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export async function POST(request) {
    try {
        let payload;
        try {
            payload = await request.json();
        } catch (error) {
            return NextResponse.json(
                { success: false, error: "Invalid JSON payload." },
                { status: 400 }
            );
        }

        const firstName = normalize(payload.firstName);
        const lastName = normalize(payload.lastName);
        const email = normalize(payload.email).toLowerCase();
        const mobile = normalize(payload.mobile);
        const subject = normalize(payload.subject);
        const message = normalize(payload.message);

        if (!firstName || !email || !subject || !message) {
            return NextResponse.json(
                { success: false, error: "Missing required fields." },
                { status: 400 }
            );
        }

        if (!isValidEmail(email)) {
            return NextResponse.json(
                { success: false, error: "Invalid email address." },
                { status: 400 }
            );
        }

        if (
            firstName.length > MAX_NAME_LENGTH ||
            lastName.length > MAX_NAME_LENGTH ||
            subject.length > MAX_SUBJECT_LENGTH ||
            message.length > MAX_MESSAGE_LENGTH ||
            mobile.length > MAX_PHONE_LENGTH
        ) {
            return NextResponse.json(
                { success: false, error: "One or more fields are too long." },
                { status: 400 }
            );
        }

        const safeFirstName = escapeHtml(firstName);
        const safeLastName = escapeHtml(lastName);
        const safeEmail = escapeHtml(email);
        const safeMobile = escapeHtml(mobile);
        const safeSubject = escapeHtml(subject);
        const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

        const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
        const proto = request.headers.get("x-forwarded-proto") || "https";
        const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || (host ? `${proto}://${host}` : "");
        const logoUrl = baseUrl ? `${baseUrl}/images/logos/enfycon.png` : "";

        const companyName = siteConfig.company?.name || "enfycon";
        const companyTagline = siteConfig.company?.tagline || "";
        const contactEmail = footerData.contactInfo?.email || siteConfig.email || "";
        const contactPhone = footerData.contactInfo?.phone || siteConfig.phone?.display || "";
        const contactAddress = footerData.contactInfo?.address || "";

        // Admin Notification Email Content
        const adminMailSubject = `New Contact Form Submission: ${subject}`;
        const adminMailContent = `
            <div style="background:#f4f6f8;padding:24px 0;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="font-family: Arial, sans-serif;">
                    <tr>
                        <td align="center">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
                                <tr>
                                    <td style="padding:24px 28px;background:#0b1a2b;color:#ffffff;">
                                        ${logoUrl ? `<img src="${logoUrl}" alt="${companyName} logo" style="display:block;height:36px;margin-bottom:12px;" />` : ""}
                                        <h2 style="margin:0;font-size:20px;line-height:1.3;">New Contact Form Submission</h2>
                                        ${companyTagline ? `<p style="margin:6px 0 0;font-size:13px;opacity:0.85;">${companyTagline}</p>` : ""}
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding:24px 28px;">
                                        <p style="margin:0 0 16px;color:#111827;font-size:14px;">You have received a new inquiry. Details below:</p>
                                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;font-size:14px;">
                                            <tr>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f9fafb;width:160px;"><strong>Name</strong></td>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;">${safeFirstName} ${safeLastName}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f9fafb;"><strong>Email</strong></td>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;"><a href="mailto:${safeEmail}" style="color:#2563eb;text-decoration:none;">${safeEmail}</a></td>
                                            </tr>
                                            <tr>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f9fafb;"><strong>Mobile</strong></td>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;">${safeMobile || "N/A"}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f9fafb;"><strong>Subject</strong></td>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;">${safeSubject}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f9fafb;vertical-align:top;"><strong>Message</strong></td>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;">${safeMessage}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding:18px 28px;background:#f9fafb;border-top:1px solid #e5e7eb;">
                                        <p style="margin:0;font-size:12px;color:#6b7280;">
                                            <strong>${companyName}</strong><br />
                                            ${contactAddress ? `${contactAddress}<br />` : ""}
                                            ${contactPhone ? `Phone: ${contactPhone}<br />` : ""}
                                            ${contactEmail ? `Email: <a href="mailto:${contactEmail}" style="color:#2563eb;text-decoration:none;">${contactEmail}</a>` : ""}
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </div>
        `;

        // User Confirmation Email Content
        const userMailSubject = `Confirmation: We received your message - ${subject}`;
        const userMailContent = `
            <div style="background:#f4f6f8;padding:24px 0;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="font-family: Arial, sans-serif;">
                    <tr>
                        <td align="center">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
                                <tr>
                                    <td style="padding:24px 28px;background:#0b1a2b;color:#ffffff;">
                                        ${logoUrl ? `<img src="${logoUrl}" alt="${companyName} logo" style="display:block;height:36px;margin-bottom:12px;" />` : ""}
                                        <h2 style="margin:0;font-size:20px;line-height:1.3;">Thanks for reaching out, ${safeFirstName}!</h2>
                                        ${companyTagline ? `<p style="margin:6px 0 0;font-size:13px;opacity:0.85;">${companyTagline}</p>` : ""}
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding:24px 28px;">
                                        <p style="margin:0 0 12px;color:#111827;font-size:14px;">
                                            We’ve received your message and our team will respond within 24-48 hours.
                                        </p>
                                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;font-size:14px;">
                                            <tr>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f9fafb;width:160px;"><strong>Subject</strong></td>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;">${safeSubject}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f9fafb;vertical-align:top;"><strong>Your Message</strong></td>
                                                <td style="padding:10px 12px;border:1px solid #e5e7eb;">${safeMessage}</td>
                                            </tr>
                                        </table>
                                        <p style="margin:16px 0 0;font-size:12px;color:#6b7280;">
                                            If you didn’t submit this request, please ignore this email.
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding:18px 28px;background:#f9fafb;border-top:1px solid #e5e7eb;">
                                        <p style="margin:0;font-size:12px;color:#6b7280;">
                                            <strong>${companyName}</strong><br />
                                            ${contactAddress ? `${contactAddress}<br />` : ""}
                                            ${contactPhone ? `Phone: ${contactPhone}<br />` : ""}
                                            ${contactEmail ? `Email: <a href="mailto:${contactEmail}" style="color:#2563eb;text-decoration:none;">${contactEmail}</a>` : ""}
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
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
                toRecipients: [adminEmail],
                replyTo: email
            }),
            sendGraphMail({
                subject: userMailSubject,
                content: userMailContent,
                toRecipients: [email]
            })
        ]);

        return NextResponse.json({ success: true, message: "Emails sent successfully!" });
    } catch (error) {
        console.error("Error sending email via Graph API:", {
            message: error?.message,
            statusCode: error?.statusCode,
            code: error?.code
        });
        return NextResponse.json(
            { success: false, error: "Failed to send email." },
            { status: 500 }
        );
    }
}
