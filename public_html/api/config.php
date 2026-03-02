<?php
// DallasLensStudio email configuration

// Where enquiries should arrive
const MAIL_TO = 'dallaslensstudio@gmail.com';

// The From address used when sending (best: a mailbox on your domain)
// Examples: hello@dallaslensstudio.com
const MAIL_FROM = 'hello@yourdomain.com';
const MAIL_FROM_NAME = 'DallasLensStudio';

// Reply-To is set to the customer's email automatically.

// SMTP settings (recommended).
// If you don't want SMTP, set SMTP_ENABLED to false and it will use mail().
const SMTP_ENABLED = true;

// Hostinger Email SMTP example:
// const SMTP_HOST = 'smtp.hostinger.com';
// const SMTP_PORT = 465;
// const SMTP_SECURE = 'ssl'; // 'ssl' or 'tls'
// const SMTP_USER = 'hello@yourdomain.com';
// const SMTP_PASS = 'YOUR_MAILBOX_PASSWORD';

// Gmail SMTP example (requires Google App Password):
// const SMTP_HOST = 'smtp.gmail.com';
// const SMTP_PORT = 465;
// const SMTP_SECURE = 'ssl';
// const SMTP_USER = 'dallaslensstudio@gmail.com';
// const SMTP_PASS = 'YOUR_GMAIL_APP_PASSWORD';

const SMTP_HOST = 'smtp.hostinger.com';
const SMTP_PORT = 465;
const SMTP_SECURE = 'ssl';
const SMTP_USER = 'hello@yourdomain.com';
const SMTP_PASS = 'YOUR_EMAIL_PASSWORD';
