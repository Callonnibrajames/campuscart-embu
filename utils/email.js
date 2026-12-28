async function sendCodeEmail(to, subject, code) {
  if (!process.env.BREVO_API_KEY || process.env.BREVO_API_KEY.includes('your_brevo')) {
    console.log('DEV MODE code for', to, ':', code);
    return { devMode: true };
  }

  const senderEmail = process.env.BREVO_SENDER || 'calvinayisi5@gmail.com';

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'accept': 'application/json',
      'api-key': process.env.BREVO_API_KEY,
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      sender: { name: 'CampusCart Embu', email: senderEmail },
      to: [{ email: to }],
      subject: subject,
      htmlContent: '<div style="font-family:sans-serif;padding:20px"><h2 style="color:#176448">CampusCart Embu</h2><p>Your verification code is:</p><h1 style="letter-spacing:8px;color:#176448">' + code + '</h1><p>Valid for 10 minutes.</p></div>'
    })
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Brevo email failed');
  return { sent: true };
}

module.exports = { sendCodeEmail };