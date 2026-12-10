import { Resend } from "resend";

declare global {
  var __env__: Record<string, string | undefined> | undefined;
}

function getEnv(key: string): string | undefined {
  if (typeof globalThis !== "undefined" && globalThis.__env__?.[key]) {
    return globalThis.__env__[key] as string;
  }
  return process.env[key];
}

let resendInstance: Resend | null = null;

function getResend(): Resend | null {
  if (resendInstance) return resendInstance;
  const apiKey = getEnv("RESEND_API_KEY");
  if (!apiKey) {
    console.warn("[Email] No RESEND_API_KEY configured");
    return null;
  }
  resendInstance = new Resend(apiKey);
  return resendInstance;
}

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  const resend = getResend();
  if (!resend) {
    console.error("[Email] Cannot send email: no email provider configured");
    return false;
  }

  const from = getEnv("EMAIL_FROM") ?? "noreply@dettyconnect.com";

  try {
    const emailOptions = {
      from,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text ?? undefined,
    } as Parameters<typeof resend.emails.send>[0];
    const result = await resend.emails.send(emailOptions);
    if (result.error) {
      console.error("[Email] Failed to send:", result.error);
      return false;
    }

    console.log("[Email] Sent");
    return true;
  } catch (error) {
    console.error("[Email] Failed to send:", error);
    return false;
  }
}

export async function sendPasswordResetEmail(
  email: string,
  resetUrl: string,
  userName: string,
): Promise<boolean> {
  const subject = "Reset your DETTYCONNECT password";
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #ffffff; border-radius: 12px; padding: 40px; border: 1px solid #e5e5e5;">
        <div style="text-align: center; margin-bottom: 32px;">
          <h1 style="font-size: 28px; font-weight: 700; color: #0b0b0c; margin: 0;">DETTYCONNECT</h1>
        </div>
        
        <p style="font-size: 16px; color: #333; margin-bottom: 16px;">Hi ${userName},</p>
        
        <p style="font-size: 16px; color: #333; margin-bottom: 16px;">
          You requested to reset your password. Click the button below to create a new password:
        </p>
        
        <div style="text-align: center; margin: 32px 0;">
          <a href="${resetUrl}" 
             style="display: inline-block; background: #0b0b0c; color: #ffffff; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px;">
            Reset Password
          </a>
        </div>
        
        <p style="font-size: 14px; color: #666; margin-bottom: 8px;">
          This link will expire in 1 hour for security reasons.
        </p>
        
        <p style="font-size: 14px; color: #666; margin-bottom: 24px;">
          If you didn't request this, you can safely ignore this email.
        </p>
        
        <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 24px 0;">
        
        <p style="font-size: 12px; color: #999; text-align: center;">
          © ${new Date().getFullYear()} DETTYCONNECT. Lagos, What's the Move?
        </p>
      </div>
    </body>
    </html>
  `;

  const text = `
    Reset your DETTYCONNECT password
    
    Hi ${userName},
    
    You requested to reset your password. Visit this link to create a new password:
    
    ${resetUrl}
    
    This link will expire in 1 hour for security reasons.
    
    If you didn't request this, you can safely ignore this email.
    
    © ${new Date().getFullYear()} DETTYCONNECT
  `;

  return sendEmail({ to: email, subject, html, text });
}

export async function sendVerificationEmail(
  email: string,
  verificationUrl: string,
  userName: string,
): Promise<boolean> {
  const subject = "Verify your DETTYCONNECT account";
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #ffffff; border-radius: 12px; padding: 40px; border: 1px solid #e5e5e5;">
        <div style="text-align: center; margin-bottom: 32px;">
          <h1 style="font-size: 28px; font-weight: 700; color: #0b0b0c; margin: 0;">DETTYCONNECT</h1>
        </div>
        
        <p style="font-size: 16px; color: #333; margin-bottom: 16px;">Hi ${userName},</p>
        
        <p style="font-size: 16px; color: #333; margin-bottom: 16px;">
          Thanks for signing up! Please verify your email address to activate your account:
        </p>
        
        <div style="text-align: center; margin: 32px 0;">
          <a href="${verificationUrl}" 
             style="display: inline-block; background: #0b0b0c; color: #ffffff; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px;">
            Verify Email
          </a>
        </div>
        
        <p style="font-size: 14px; color: #666; margin-bottom: 8px;">
          This link will expire in 24 hours.
        </p>
        
        <p style="font-size: 14px; color: #666; margin-bottom: 24px;">
          If you didn't create an account, you can safely ignore this email.
        </p>
        
        <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 24px 0;">
        
        <p style="font-size: 12px; color: #999; text-align: center;">
          © ${new Date().getFullYear()} DETTYCONNECT. Lagos, What's the Move?
        </p>
      </div>
    </body>
    </html>
  `;

  const text = `
    Verify your DETTYCONNECT account
    
    Hi ${userName},
    
    Thanks for signing up! Please verify your email address to activate your account:
    
    ${verificationUrl}
    
    This link will expire in 24 hours.
    
    If you didn't create an account, you can safely ignore this email.
    
    © ${new Date().getFullYear()} DETTYCONNECT
  `;

  return sendEmail({ to: email, subject, html, text });
}
