import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { render } from '@react-email/render'
import CCGEMarketingEmailResend from '@/components/CCGEEmailTemplate'

export async function GET() {
    try {
        const resend = new Resend(process.env.RESEND_API_KEY);

        // Render the CCGE email template to HTML
        const emailHtml = await render(CCGEMarketingEmailResend());

        const { data, error } = await resend.emails.send({
            from: 'CCGE <onboarding@resend.dev>',
            to: ['saitej4865@gmail.com'],
            subject: 'Transform Your Career with International Tax Expertise - Limited Time Offer',
            html: emailHtml,
        })

        if (error) {
            console.error('Error sending email:', error);
            return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
        }

        console.log('CCGE Email sent successfully:', data);
        return NextResponse.json({ 
            message: 'hello : world',
            emailId: data?.id,
            emailType: 'CCGE Marketing Email'
        });
    } catch (error) {
        console.error('Unexpected error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}