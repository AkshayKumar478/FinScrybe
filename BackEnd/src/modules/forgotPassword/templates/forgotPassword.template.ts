export const passwordResetTemplate = (resetUrl: string): string => `
  <div style="font-family: Arial, sans-serif; color: #172033; line-height: 1.6;">
    <h2>Reset your FinScrybe password</h2>
    <p>We received a request to reset the password for your account.</p>
    <p><a href="${resetUrl.replace(/&/g, "&amp;")}" style="display:inline-block;padding:12px 18px;background:#635bff;color:#fff;text-decoration:none;border-radius:6px;">Reset password</a></p>
    <p>This link expires in 30 minutes and can only be used once.</p>
    <p>If you did not request this, you can ignore this email.</p>
  </div>
`;
