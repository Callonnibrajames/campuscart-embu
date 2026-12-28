const nodemailer = require('nodemailer');

async function sendCodeEmail(to, subject, code) {
  if (!process.env.EMAIL_USER || process.env.EMAIL_USER.includes('your_email')) {
    console.log('DEV MODE code for', to, ':', code);
    return { devMode: true };
  }
  const t = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
  await t.sendMail({
    from: '"CampusCart Embu" <' + process.env.EMAIL_USER + '>',
    to,
    subject,
    html: '<div style="font-family:sans-serif;padding:20px"><h2 style="color:#176448">CampusCart Embu</h2><p>Your verification code is:</p><h1 style="letter-spacing:8px;color:#176448">' + code + '</h1><p>Valid for 10 minutes.</p></div>'
  });
  return { sent: true };
}

module.exports = { sendCodeEmail };