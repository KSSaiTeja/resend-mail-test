import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { render } from '@react-email/render';
import SavartFraudAwarenessEmail from '@/components/SavartFraudAwarenessEmail';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    // Since we're using hardcoded emails, we don't need to parse request body
    const recipients = ['saitej4865@gmail.com'];

    // Render the Savart fraud awareness email template to HTML
    const emailHtml = await render(SavartFraudAwarenessEmail());

    const { data, error } = await resend.emails.send({
      from: 'Savart Security Team <security@savart.com>',
      to: recipients,
      replyTo: '21985a0409@raghuenggcollege.in',
      subject: '🚨 Important Security Alert - Protect Yourself from Financial Fraud',
      html: emailHtml,
    });

    if (error) {
      console.error('Error sending Savart email:', error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    console.log('Savart Fraud Awareness Email sent successfully:', data);
    return NextResponse.json({ 
      message: 'Savart fraud awareness email sent successfully',
      emailId: data?.id,
      emailType: 'Savart Fraud Awareness Email',
      recipients: recipients
    });

  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Savart Fraud Awareness Email API is ready',
    usage: 'Send POST request with { to, recipientName? }',
    example: {
      to: 'example@email.com',
      recipientName: 'John Doe'
    }
  });
}
