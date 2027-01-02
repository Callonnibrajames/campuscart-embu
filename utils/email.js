const nodemailer = require('nodemailer');

function makeTransporter(){
  if(process.env.BREVO_API_KEY){
    // Use Brevo SMTP relay
    return nodemailer.createTransport({
      host: 'smtp-relay.brevo.com',
      port: 587,
      secure: false,
      auth: { user: process.env.BREVO_SENDER || process.env.EMAIL_USER, pass: process.env.BREVO_API_KEY }
    });
  }
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
  });
}

async function sendCodeEmail(to, subject, code){
  if(!process.env.EMAIL_USER && !process.env.BREVO_API_KEY){
    return { devMode: true };
  }
  const t = makeTransporter();
  await t.sendMail({
    from: process.env.BREVO_SENDER || process.env.EMAIL_USER,
    to,
    subject,
    text: `Your Campus Cart code is ${code}. It expires in 10 minutes.`
  });
  return { devMode: false };
}

async function sendCustomerCareEmail(fromEmail, fromName, message, type){
  const CARE_EMAIL = 'calvi3944@gmail.com';
  const t = makeTransporter();
  await t.sendMail({
    from: process.env.BREVO_SENDER || process.env.EMAIL_USER,
    to: CARE_EMAIL,
    replyTo: fromEmail || undefined,
    subject: `Campus Cart ${type || 'Customer Care'} — from ${fromName || fromEmail}`,
    text: `From: ${fromName || ''} <${fromEmail || ''}>\nType: ${type || 'customer'}\n\n${message}`
  });
}

module.exports = { sendCodeEmail, sendCustomerCareEmail };