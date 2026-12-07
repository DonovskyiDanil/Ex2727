const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

module.exports.sendNotification = async (
  email,
  status,
  { offerId, offerTitle, reason } = {}
) => {
  if (!email) {
    return null;
  }

  const lines = [
    'Your offer has been reviewed by a moderator.',
    `Status: ${status}.`,
  ];

  if (offerId || offerTitle) {
    const offerLabel = [
      offerTitle ? `"${offerTitle}"` : null,
      offerId ? `(ID: ${offerId})` : null,
    ]
      .filter(Boolean)
      .join(' ');
    lines.push(`Offer: ${offerLabel}`);
  }

  if (reason) {
    lines.push(`Rejection reason: ${reason}`);
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Decision regarding your offer',
    text: lines.join('\n'),
  };

  return transporter.sendMail(mailOptions);
};