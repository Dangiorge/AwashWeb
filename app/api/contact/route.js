import nodemailer from 'nodemailer';

export async function POST(req) {
  const body = await req.json();
  const { name, email, subject, message } = body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  try {
    await transporter.sendMail({
      from: `"Hospital Website" <${process.env.SMTP_USER}>`,
      to: 'dangiorge@gmail.com',
      subject: `Message from ${name} - ${subject}`,
      html: `
        <h3>New Message Received</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    });

    return new Response(JSON.stringify({ success: true }), {
      status: 200
    });
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ success: false, error: 'Failed to send' }),
      { status: 500 }
    );
  }
}
