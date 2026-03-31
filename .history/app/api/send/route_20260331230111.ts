import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";

    let name = "";
    let email = "";
    let message = "";

    if (contentType.includes("application/json")) {
      const body = await req.json();
      name = body.name || "";
      email = body.email || "";
      message = body.message || "";
    } else {
      const formData = await req.formData();
      name = String(formData.get("name") || "");
      email = String(formData.get("email") || "");
      message = String(formData.get("message") || "");
    }

    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "patilsanika0111@gmail.com", // replace with your real email
      subject: `New Portfolio Message from ${name}`,
      replyTo: email,
      html: `
        <h2>New Contact Form Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    return new Response("Message sent successfully!", { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response("Failed to send message.", { status: 500 });
  }
}