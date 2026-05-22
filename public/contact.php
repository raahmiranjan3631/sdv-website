<?php
/**
 * SONU DIGITAL VISION - FULL LOGIC ENGINE
 * Handles everything: Lead Emails, Client Auto-Reply, and Local Data Backup.
 */

// 1. SETTINGS
$to_email = "sdvision656@gmail.com";
$from_email = "studio@sonudigitalvision.in";
$site_name = "Sonu Digital Vision";

// 2. GET FORM DATA
$data = [
    'Date' => date('Y-m-d H:i:s'),
    'First Name' => $_POST['firstName'] ?? '',
    'Last Name' => $_POST['lastName'] ?? '',
    'Email' => $_POST['email'] ?? '',
    'Phone' => $_POST['phone'] ?? '',
    'Service' => $_POST['serviceType'] ?? '',
    'Event Date' => $_POST['eventDate'] ?? '',
    'Location' => $_POST['location'] ?? '',
    'Message' => $_POST['message'] ?? ''
];

// 3. SAVE TO LOCAL DATA LOG (CSV - Backup)
$file = 'inquiries.csv';
$is_new = !file_exists($file);
$fp = fopen($file, 'a');
if ($is_new) { fputcsv($fp, array_keys($data)); } // Add header if new file
fputcsv($fp, array_values($data));
fclose($fp);

// 4. SEND EMAIL TO YOU (The Lead)
$subject_to_me = "New Studio Inquiry: " . $data['First Name'] . " - " . $data['Service'];
$body_to_me = "
    <div style='font-family: sans-serif; padding: 20px; border: 1px solid #eee;'>
        <h2 style='color: #333;'>New Inquiry Received</h2>
        <hr>
        <p><strong>Client:</strong> {$data['First Name']} {$data['Last Name']}</p>
        <p><strong>Email:</strong> {$data['Email']}</p>
        <p><strong>Phone:</strong> {$data['Phone']}</p>
        <p><strong>Service:</strong> {$data['Service']}</p>
        <p><strong>Date:</strong> {$data['Event Date']}</p>
        <p><strong>Location:</strong> {$data['Location']}</p>
        <p><strong>Message:</strong><br>{$data['Message']}</p>
    </div>
";

$headers = "MIME-Version: 1.0\r\nContent-type:text/html;charset=UTF-8\r\n";
$headers .= "From: $site_name <$from_email>\r\n";
$headers .= "Reply-To: {$data['Email']}\r\n";

mail($to_email, $subject_to_me, $body_to_me, $headers);

// 5. SEND EMAIL TO CLIENT (Professional Auto-Reply)
if (!empty($data['Email'])) {
    $subject_to_client = "Thank you for contacting Sonu Digital Vision";
    $body_to_client = "
        <div style='font-family: sans-serif; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #f0f0f0;'>
            <h2 style='color: #000; font-weight: 300;'>Hello {$data['First Name']},</h2>
            <p>Thank you for reaching out to <strong>Sonu Digital Vision</strong>.</p>
            <p>We have received your inquiry regarding <strong>{$data['Service']}</strong>. Our team is currently reviewing your vision and will get back to you within 24-48 hours to discuss the details.</p>
            <p>We look forward to potentially crafting a story that you will cherish for life.</p>
            <br>
            <p style='font-size: 14px; color: #666;'>Best regards,</p>
            <p><strong>Rashmi Ranjan Sutar</strong><br>Founder, Sonu Digital Vision</p>
            <hr style='border: none; border-top: 1px solid #eee; margin: 20px 0;'>
            <p style='font-size: 12px; color: #999;'>sdvision656@gmail.com | +91 8984655149</p>
        </div>
    ";
    mail($data['Email'], $subject_to_client, $body_to_client, $headers);
}

// 6. ATTEMPT GOOGLE SPREADSHEET (In background)
$google_script_url = "https://script.google.com/macros/s/AKfycbycTtyY6zSAYf-FvNlCqf6wz_Ew-p3bS12V_U88tDk1rY_y_k41uM-DntuR5Wp1-WlR/exec";
$ch = curl_init($google_script_url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTREDIR, 3);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    'firstName' => $data['First Name'],
    'lastName' => $data['Last Name'],
    'email' => $data['Email'],
    'phone' => $data['Phone'],
    'serviceType' => $data['Service'],
    'eventDate' => $data['Event Date'],
    'location' => $data['Location'],
    'message' => $data['Message']
]));
curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Type: application/json'));
curl_setopt($ch, CURLOPT_TIMEOUT, 5);
curl_exec($ch);
curl_close($ch);

echo "Success";
?>
