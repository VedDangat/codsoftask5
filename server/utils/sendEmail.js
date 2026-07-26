const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async ({ to, subject, html }) => {
  const mailOptions = {
    from: `"OFOWEN Store" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  };
  await transporter.sendMail(mailOptions);
};

const orderConfirmationEmail = (user, order) => `
  <div style="font-family: 'Poppins', sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
    <div style="background: linear-gradient(135deg, #E9D8FD 0%, #D8B4FE 100%); padding: 40px 30px; text-align: center;">
      <h1 style="color: #111111; font-size: 28px; margin: 0; letter-spacing: 2px;">OFOWEN</h1>
      <p style="color: #6B46C1; margin: 5px 0 0;">Walk Beyond Limits.</p>
    </div>
    <div style="padding: 30px;">
      <h2 style="color: #111111;">Order Confirmed! 🎉</h2>
      <p style="color: #555; font-size: 16px;">Hi ${user.name}, thank you for your order!</p>
      <div style="background: #F8F9FA; border-radius: 8px; padding: 20px; margin: 20px 0;">
        <p><strong>Order ID:</strong> ${order.invoiceNumber}</p>
        <p><strong>Total:</strong> ₹${order.totalPrice}</p>
        <p><strong>Payment:</strong> ${order.paymentMethod}</p>
        <p><strong>Status:</strong> ${order.orderStatus}</p>
      </div>
      <p style="color: #555;">You'll receive a tracking update once your order ships.</p>
      <a href="${process.env.CLIENT_URL}/orders/${order._id}" style="display: inline-block; background: #111111; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; margin-top: 10px;">View Order</a>
    </div>
    <div style="background: #F8F9FA; padding: 20px; text-align: center; color: #888; font-size: 13px;">
      <p>© 2024 OFOWEN. All rights reserved.</p>
    </div>
  </div>
`;

module.exports = { sendEmail, orderConfirmationEmail };
