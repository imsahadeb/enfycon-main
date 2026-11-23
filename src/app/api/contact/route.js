import { NextResponse } from "next/server";
import { sendContactEmails } from "@/libs/microsoftGraphMail";

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export async function POST(request) {
	try {
		const body = await request.json();
		const firstName = String(body.firstName || "").trim();
		const lastName = String(body.lastName || "").trim();
		const email = String(body.email || "").trim();
		const mobile = String(body.mobile || "").trim();
		const subject = String(body.subject || "").trim();
		const message = String(body.message || "").trim();

		if (!firstName || !email || !subject || !message || !isValidEmail(email)) {
			return NextResponse.json({ success: false, error: "Please provide your name, a valid email, a subject, and a message." }, { status: 400 });
		}

		await sendContactEmails({ firstName, lastName, email, mobile, subject, message });

		return NextResponse.json({
			success: true,
			message: "Your request reached our staffing team. We’ll follow up using the contact details you provided.",
		});
	} catch (error) {
		console.error("Contact email delivery failed:", error);
		const isConfigurationError = error.message?.includes("not configured");
		return NextResponse.json(
			{
				success: false,
				error: isConfigurationError
					? "Email service is not configured. Please contact us directly at connect@alcalix.com."
					: "We could not send your message right now. Please try again or email connect@alcalix.com.",
			},
			{ status: isConfigurationError ? 503 : 502 },
		);
	}
}
