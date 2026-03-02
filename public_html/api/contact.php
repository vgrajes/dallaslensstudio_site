<?php
require __DIR__ . '/config.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['error' => 'Method not allowed']);
  exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) { $data = []; }

$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$phone = trim($data['phone'] ?? '');
$eventType = trim($data['eventType'] ?? 'General');
$eventDate = trim($data['eventDate'] ?? '');
$message = trim($data['message'] ?? '');

function is_valid_email($e) {
  return (bool) filter_var($e, FILTER_VALIDATE_EMAIL);
}

if (strlen($name) < 2) { http_response_code(400); echo json_encode(['error'=>'Please enter your name.']); exit; }
if (!is_valid_email($email)) { http_response_code(400); echo json_encode(['error'=>'Please enter a valid email.']); exit; }
if (strlen($message) < 10) { http_response_code(400); echo json_encode(['error'=>'Please enter a message (10+ characters).']); exit; }

$subject = 'DallasLensStudio Enquiry — ' . $name . ' (' . ($eventType ?: 'General') . ')';
$body = "New enquiry received:\n\n" .
        "Name: $name\n" .
        "Email: $email\n" .
        "Phone: $phone\n" .
        "Event Type: $eventType\n" .
        "Event Date: $eventDate\n\n" .
        "Message:\n$message\n";

// Try PHPMailer if present
function try_phpmailer_send($subject, $body, $replyToEmail, $replyToName) {
  if (!SMTP_ENABLED) return false;

  $autoload = __DIR__ . '/vendor/autoload.php';
  $manualA = __DIR__ . '/phpmailer/src/PHPMailer.php';

  if (file_exists($autoload)) {
    require_once $autoload;
  } elseif (file_exists($manualA)) {
    require_once __DIR__ . '/phpmailer/src/Exception.php';
    require_once __DIR__ . '/phpmailer/src/PHPMailer.php';
    require_once __DIR__ . '/phpmailer/src/SMTP.php';
  } else {
    return false;
  }

  if (!class_exists('PHPMailer\\PHPMailer\\PHPMailer')) return false;

  $mail = new PHPMailer\PHPMailer\PHPMailer(true);

  $mail->isSMTP();
  $mail->Host = SMTP_HOST;
  $mail->SMTPAuth = true;
  $mail->Username = SMTP_USER;
  $mail->Password = SMTP_PASS;
  if (SMTP_SECURE === 'tls') {
    $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
  } else {
    $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS;
  }
  $mail->Port = SMTP_PORT;

  $mail->setFrom(MAIL_FROM, MAIL_FROM_NAME);
  $mail->addAddress(MAIL_TO);
  $mail->addReplyTo($replyToEmail, $replyToName);
  $mail->Subject = $subject;
  $mail->Body = $body;

  return $mail->send();
}

try {
  $sent = try_phpmailer_send($subject, $body, $email, $name);

  if (!$sent) {
    // Fallback to PHP mail() (less reliable, but works on many shared hosts)
    $headers = [];
    $headers[] = 'From: ' . MAIL_FROM_NAME . ' <' . MAIL_FROM . '>';
    $headers[] = 'Reply-To: ' . $name . ' <' . $email . '>';
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';

    $ok = mail(MAIL_TO, $subject, $body, implode("\r\n", $headers));
    if (!$ok) {
      http_response_code(500);
      echo json_encode(['error' => 'Failed to send email. Configure SMTP/PHPMailer for best results.']);
      exit;
    }
  }

  echo json_encode(['ok' => true]);
} catch (Throwable $e) {
  http_response_code(500);
  echo json_encode(['error' => 'Failed to send message.']);
}
