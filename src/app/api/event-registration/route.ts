import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { isChristmasEventActive } from '@/utils/christmasEvent';

const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder');

export async function POST(request: Request) {
  try {
    if (!isChristmasEventActive()) {
      return NextResponse.json(
        { error: 'Registration for Christmas Competitions 2026 has concluded.' },
        { status: 400 }
      );
    }
    const body = await request.json();
    const {
      fullName,
      age,
      standard,
      schoolName,
      whatsappNumber,
      selectedCompetitions,
      parentName,
      transactionId,
      totalFee,
    } = body;

    if (!fullName || !whatsappNumber || !age || !schoolName || !standard) {
      return NextResponse.json(
        { error: 'Please fill in all required participant details.' },
        { status: 400 }
      );
    }

    if (!selectedCompetitions || !Array.isArray(selectedCompetitions) || selectedCompetitions.length === 0) {
      return NextResponse.json(
        { error: 'Please select at least one competition to register.' },
        { status: 400 }
      );
    }

    const competitionsList = selectedCompetitions.join(', ');

    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
        <h2 style="color: #c53030; text-align: center;">🎄 New Christmas Competitions 2026 Registration 🎅</h2>
        <hr style="border: 0; border-top: 1px solid #ddd;" />
        <p><strong>Participant Name:</strong> ${fullName}</p>
        <p><strong>Age:</strong> ${age} years</p>
        <p><strong>Class / Standard:</strong> ${standard}</p>
        <p><strong>School Name:</strong> ${schoolName}</p>
        <p><strong>WhatsApp Phone:</strong> ${whatsappNumber}</p>
        <p><strong>Parent / Guardian Name:</strong> ${parentName || 'Not specified'}</p>
        <p><strong>Selected Competitions:</strong> <span style="background-color: #fef08a; padding: 2px 8px; border-radius: 4px; font-weight: bold;">${competitionsList}</span></p>
        <p><strong>Calculated Total Fee:</strong> ₹${totalFee || (selectedCompetitions.length * 100)}</p>
        <p><strong>GPay / UPI Reference:</strong> ${transactionId || 'Payment pending / Cash / To be verified via WhatsApp'}</p>
        <hr style="border: 0; border-top: 1px solid #ddd;" />
        <p style="font-size: 12px; color: #718096; text-align: center;">Submitted from Topper Town Academy website.</p>
      </div>
    `;

    // Send email notification if RESEND_API_KEY is configured
    let emailResult = null;
    if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== 're_placeholder') {
      try {
        emailResult = await resend.emails.send({
          from: 'Events Registration <onboarding@resend.dev>',
          to: 'toppertown2000@gmail.com',
          subject: `🎄 Christmas Registration: ${fullName} (${competitionsList})`,
          html: emailContent,
        });
      } catch (err) {
        console.warn('Resend email notification failed, but registration will succeed:', err);
      }
    }

    // Pre-composed WhatsApp message for direct verification
    const waText = encodeURIComponent(
      `🎄 *Christmas Competitions 2026 Registration*\n\n` +
      `*Name:* ${fullName}\n` +
      `*Age:* ${age}\n` +
      `*Class/Std:* ${standard}\n` +
      `*School:* ${schoolName}\n` +
      `*Phone (WhatsApp):* ${whatsappNumber}\n` +
      (parentName ? `*Parent:* ${parentName}\n` : '') +
      `*Competitions:* ${competitionsList}\n` +
      `*Total Fee:* ₹${totalFee || (selectedCompetitions.length * 100)}\n` +
      (transactionId ? `*UPI/GPay Ref:* ${transactionId}\n\n` : '\n') +
      `Please confirm my registration and share the timing & venue details. Thank you!`
    );

    const whatsappLink = `https://wa.me/917604974269?text=${waText}`;

    return NextResponse.json({
      success: true,
      message: 'Registration received successfully!',
      whatsappLink,
      data: {
        fullName,
        age,
        standard,
        schoolName,
        whatsappNumber,
        selectedCompetitions,
        totalFee: totalFee || (selectedCompetitions.length * 100),
      },
      emailResult,
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Failed to process registration. Please try again or register via WhatsApp.' },
      { status: 500 }
    );
  }
}

