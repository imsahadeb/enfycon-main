const getGraphConfig = () => {
	const clientId = process.env.GRAPH_CLIENT_ID || process.env["graph-client-id"];
	const clientSecret = process.env.GRAPH_CLIENT_SECRET || process.env["graph-client-secret"];
	const tenantId = process.env.GRAPH_TENANT_ID || process.env["graph-tenant-id"];
	const sender = process.env.CONTACT_EMAIL_FROM;
	const recipient = process.env.CONTACT_EMAIL_TO;

	if (!clientId || !clientSecret || !tenantId || !sender || !recipient) {
		throw new Error("Email service is not configured. Set Graph credentials, tenant ID, CONTACT_EMAIL_FROM, and CONTACT_EMAIL_TO.");
	}

	return { clientId, clientSecret, tenantId, sender, recipient };
};

const getAccessToken = async ({ clientId, clientSecret, tenantId }) => {
	const response = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`, {
		method: "POST",
		headers: { "Content-Type": "application/x-www-form-urlencoded" },
		body: new URLSearchParams({
			client_id: clientId,
			client_secret: clientSecret,
			scope: "https://graph.microsoft.com/.default",
			grant_type: "client_credentials",
		}),
		cache: "no-store",
	});

	if (!response.ok) {
		throw new Error(`Microsoft Graph authentication failed (${response.status}).`);
	}

	const { access_token: accessToken } = await response.json();
	if (!accessToken) throw new Error("Microsoft Graph did not return an access token.");
	return accessToken;
};

export const sendContactEmails = async ({ firstName, lastName, email, mobile, subject, message }) => {
	const graphConfig = getGraphConfig();
	const accessToken = await getAccessToken(graphConfig);
	const { sender, recipient } = graphConfig;
	const displayName = [firstName, lastName].filter(Boolean).join(" ");
	const safeSubject = subject.replace(/[\r\n]+/g, " ").trim();

	const messages = [
		{
			message: {
				subject: `Website staffing inquiry: ${safeSubject}`,
				toRecipients: [{ emailAddress: { address: recipient } }],
				replyTo: [{ emailAddress: { address: email, name: displayName } }],
				body: {
					contentType: "Text",
					content: [
						"New staffing inquiry from the Alcalix website",
					`Name: ${displayName}`,
					`Email: ${email}`,
					`Phone: ${mobile || "Not provided"}`,
					`Subject: ${safeSubject}`,
					"Message:",
					message,
				].join("\n"),
				},
			},
			saveToSentItems: true,
		},
		{
			message: {
				subject: `We received your staffing inquiry: ${safeSubject}`,
				toRecipients: [{ emailAddress: { address: email } }],
				body: {
					contentType: "Text",
					content: `Hi ${firstName},\n\nThank you for contacting Alcalix Systems Inc. We received your message about “${safeSubject}” and our staffing team will follow up.\n\nAlcalix Systems Inc.\n${sender}`,
				},
			},
			saveToSentItems: true,
		},
	];

	for (const payload of messages) {
		const response = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(sender)}/sendMail`, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${accessToken}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify(payload),
			cache: "no-store",
		});

		if (!response.ok) {
			throw new Error(`Microsoft Graph could not send a contact email (${response.status}).`);
		}
	}
};
