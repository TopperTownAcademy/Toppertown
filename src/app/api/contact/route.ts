import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder');

export async function POST(request: Request) {
  try {
    const { name, phone, email, course, message } = await request.json();

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Name and Phone number are required' },
        { status: 400 }
      );
    }

    const emailContent = `
      <h1>New Enquiry from Topper Town Academy</h1>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email || 'Not provided'}</p>
      <p><strong>Course Interested:</strong> ${course || 'Not specified'}</p>
      <p><strong>Message:</strong></p>
      <p>${message || 'No message provided'}</p>
    `;

    const data = await resend.emails.send({
      from: 'Enquiry <onboarding@resend.dev>',
      to: 'toppertown2000@gmail.com', // Replace with the actual receiver email
      subject: `New Enquiry from ${name}`,
      html: emailContent,
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
