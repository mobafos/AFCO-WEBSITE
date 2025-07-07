'use server';

import { z } from 'zod';

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(1),
  service: z.string(),
  message: z.string().min(10).max(500),
});

/**
 * Server action to handle contact form submission.
 * In a real application, this would use a service like Resend, SendGrid, or Nodemailer to send an email.
 * For now, it logs the data to the console and simulates a successful submission.
 *
 * @param data The form data.
 * @returns An object with success status and a message.
 */
export async function sendContactEmail(data: z.infer<typeof formSchema>) {
  const parsedData = formSchema.safeParse(data);

  if (!parsedData.success) {
    return { success: false, message: 'Invalid form data. Please check your entries and try again.' };
  }

  const { name, email, service, message, phone } = parsedData.data;

  // --- Email Sending Logic ---
  // In a production environment, you would integrate a transactional email service here.
  // The following console logs simulate what would be sent.
  console.log('--- New Contact Form Submission ---');
  console.log(`Recipient: info@afcollp.com`);
  console.log(`From: "${name}" <noreply@yourdomain.com>`); // Use a no-reply address from your domain
  console.log(`Reply-To: ${email}`);
  console.log(`Subject: New Inquiry via AFCO Website: ${service}`);
  console.log('--- Email Body ---');
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Phone: ${phone}`);
  console.log(`Service: ${service}`);
  console.log(`Message:\n${message}`);
  console.log('------------------------------------');
  
  // To implement actual email sending, you could use a library like 'resend' or 'nodemailer'.
  // Example with Resend:
  /*
  import { Resend } from 'resend';
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    await resend.emails.send({
      from: 'AFCO Website <onboarding@resend.dev>', // Your verified domain on Resend
      to: 'info@afcollp.com',
      reply_to: email,
      subject: `New Inquiry: ${service}`,
      html: `
        <h1>New Contact Form Submission</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Service:</strong> ${service}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    });
    return { success: true, message: 'Message sent successfully!' };
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, message: 'Failed to send message. Please try again later.' };
  }
  */

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Return a success response for the demo
  return { success: true, message: 'Message sent successfully!' };
}
