import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { render } from '@react-email/render';
import CCGEEmailTemplate from '../../../components/CCGEEmailTemplate';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { to, recipientName, courseType } = await request.json();

    if (!to) {
      return NextResponse.json({ error: 'Email address is required' }, { status: 400 });
    }

    // Render the React email component to HTML
    const emailHtml = render(CCGEEmailTemplate({ 
      recipientName: recipientName || 'Professional',
      courseType: courseType || 'both'
    }));

    const { data, error } = await resend.emails.send({
      from: 'CCGE <onboarding@resend.dev>',
      to: [to],
      subject: '🚀 Transform Your Career with International Tax Expertise - Limited Time Offer',
      html: emailHtml,
    });

    if (error) {
      console.error('Error sending email:', error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    console.log('CCGE Email sent successfully:', data);
    return NextResponse.json({ 
      message: 'CCGE email sent successfully',
      emailId: data?.id,
      recipient: to
    });

  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'CCGE Email API is ready',
    usage: 'Send POST request with { to, recipientName?, courseType? }',
    example: {
      to: 'example@email.com',
      recipientName: 'John Doe',
      courseType: 'both'
    }
  });
}
