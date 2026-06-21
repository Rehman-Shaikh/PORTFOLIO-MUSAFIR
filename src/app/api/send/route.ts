import { NextResponse } from "next/server";
import { Resend } from "resend";

// Resend ko uski API key ke sath initialize kiya (Yeh key .env file se aayegi)
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    // Front-end se bheja hua data nikalna
    const { name, email, message } = await req.json();

    // Validation check
    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Resend ke through mail send karna
    const data = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>", // Shuru me Resend yahi default domain deta hai testing ke liye
      to: "banshpurwawallah10@gmail.com", //  Yahan APNA REAL EMAIL ID daalna jahan aapko message chahiye
      subject: `New Portfolio Message from ${name}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}