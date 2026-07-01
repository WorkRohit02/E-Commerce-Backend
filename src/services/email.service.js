const nodemailer = require('nodemailer');

function createTransporter() {
    const host = process.env.EMAIL_HOST;
    const port = Number(process.env.EMAIL_PORT || 587);
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;

    if (!host || !user || !pass) {
        return null;
    }

    return nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
            user,
            pass
        }
    });
}

async function sendMail({ to, subject, text, html }) {
    const transporter = createTransporter();

    if (!transporter) {
        console.warn('Email sending skipped because SMTP credentials are not configured.');
        return { skipped: true };
    }

    return transporter.sendMail({
        from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
        to,
        subject,
        text,
        html
    });
}

function buildVerificationEmailContent(username, verificationUrl) {
    const subject = 'Verify your email address';
    const text = `Hi ${username},\n\nPlease verify your email address by visiting: ${verificationUrl}`;
    const html = `
        <div style="font-family: Arial, sans-serif; line-height: 1.5;">
            <h2>Email Verification</h2>
            <p>Hi ${username},</p>
            <p>Please verify your email address by clicking the link below:</p>
            <p><a href="${verificationUrl}" target="_blank" rel="noreferrer">Verify Email</a></p>
        </div>
    `;

    return { subject, text, html };
}

function buildOrderConfirmationEmailContent(username, order) {
    const subject = 'Your order has been placed successfully';
    const text = `Hi ${username},\n\nYour order ${order._id} has been placed successfully. Total amount: ${order.totalAmount}.`;
    const html = `
        <div style="font-family: Arial, sans-serif; line-height: 1.5;">
            <h2>Order Confirmed</h2>
            <p>Hi ${username},</p>
            <p>Your order <strong>${order._id}</strong> has been placed successfully.</p>
            <p><strong>Status:</strong> ${order.orderStatus}</p>
            <p><strong>Total Amount:</strong> ${order.totalAmount}</p>
        </div>
    `;

    return { subject, text, html };
}

async function sendVerificationEmail(user, verificationUrl) {
    const content = buildVerificationEmailContent(user.username, verificationUrl);
    return sendMail({
        to: user.email,
        subject: content.subject,
        text: content.text,
        html: content.html
    });
}

async function sendOrderConfirmationEmail(user, order) {
    const content = buildOrderConfirmationEmailContent(user.username, order);
    return sendMail({
        to: user.email,
        subject: content.subject,
        text: content.text,
        html: content.html
    });
}

module.exports = {
    sendVerificationEmail,
    sendOrderConfirmationEmail,
    buildVerificationEmailContent,
    buildOrderConfirmationEmailContent
};
