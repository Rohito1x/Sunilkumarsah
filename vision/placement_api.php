<?php
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/includes/placements_data.php';

header('Content-Type: application/json; charset=utf-8');

if (!isset($_SESSION['admin_id']) || (int)$_SESSION['admin_id'] <= 0) {
    if (class_exists('SessionManager')) {
        SessionManager::restoreAuthFromCookie();
    }
}

if (!isset($_SESSION['admin_id']) || (int)$_SESSION['admin_id'] <= 0) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized access. Please log in again.']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

$rawBody = file_get_contents('php://input');
$payload = json_decode((string)$rawBody, true);
if (!is_array($payload)) {
    $payload = $_POST;
}

$csrfToken = trim((string)($payload['csrf_token'] ?? ''));
$sessionToken = $_SESSION['csrf_token'] ?? '';
if (empty($csrfToken) || empty($sessionToken) || !hash_equals($sessionToken, $csrfToken)) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Security CSRF token validation failed.']);
    exit;
}

if (!isset($pdo) || !$pdo) {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Database connection is unavailable.']);
    exit;
}

ensurePlacementsSchema($pdo);

function logPlacementActivity(PDO $pdo, string $action, ?string $details = null): void {
    try {
        $stmt = $pdo->prepare('INSERT INTO activity_log (admin_id, admin_email, action, details, ip_address) VALUES (?, ?, ?, ?, ?)');
        $stmt->execute([
            $_SESSION['admin_id'] ?? null,
            $_SESSION['admin_email'] ?? 'Admin',
            $action,
            $details,
            $_SERVER['REMOTE_ADDR'] ?? ''
        ]);
    } catch (PDOException $e) {
        // Ignore if activity_log unavailable
    }
}

$action = trim((string)($payload['action'] ?? ''));
$offerStages = ['Offer Received', 'Fee Paid', 'Visa Applied', 'Visa Approved', 'Enrolled'];
$approvedStages = ['Visa Approved', 'Enrolled'];

try {
    if ($action === 'add_student') {
        $name = trim((string)($payload['full_name'] ?? ''));
        $fatherName = trim((string)($payload['father_name'] ?? ''));
        $motherName = trim((string)($payload['mother_name'] ?? ''));
        $dobRaw = trim((string)($payload['date_of_birth'] ?? ''));
        $dob = ($dobRaw !== '' && preg_match('/^\d{4}-\d{2}-\d{2}$/', $dobRaw)) ? $dobRaw : null;
        $email = trim((string)($payload['email'] ?? ''));
        $phone = trim((string)($payload['phone'] ?? ''));
        $address = trim((string)($payload['address'] ?? ''));
        $passport = strtoupper(trim((string)($payload['passport_no'] ?? '')));
        $university = trim((string)($payload['target_university'] ?? ''));
        $country = trim((string)($payload['country'] ?? ''));
        $course = trim((string)($payload['course'] ?? ''));
        $degreeLevel = trim((string)($payload['degree_level'] ?? "Master's"));
        $intake = trim((string)($payload['intake'] ?? 'Fall 2026'));
        $counselor = trim((string)($payload['counselor'] ?? 'Roshni Bhattarai'));
        $status = trim((string)($payload['status'] ?? 'Applied'));
        $note = trim((string)($payload['note'] ?? ''));

        if ($name === '' || $email === '' || $phone === '' || $university === '' || $course === '') {
            throw new Exception('Name, Mobile Number, Email ID, Course, and University/College Name are required.');
        }
        if ($intake === '') {
            $intake = 'Fall 2026';
        }

        if (!in_array($status, getPlacementStatuses(), true)) {
            $status = 'Applied';
        }

        $intakesMap = getPlacementIntakes();
        $intakeMonth = $intakesMap[$intake] ?? $intake;
        $submittedMonth = date('M');
        $today = date('Y-m-d');

        $uniList = getPlacementUniversities();
        $commission = 2800;
        foreach ($uniList as $u) {
            if ($u['name'] === $university) {
                $commission = $u['commission'];
                break;
            }
        }
        if ($status === 'Rejected') {
            $commission = 0;
        }

        $hasOffer = in_array($status, $offerStages, true);
        $offerType = $hasOffer ? 'Unconditional' : null;
        $studentCode = 'VP-' . date('Y') . '-' . random_int(200, 999);

        // Ensure unique student_code
        $chk = $pdo->prepare('SELECT COUNT(*) FROM student_placements WHERE student_code = ?');
        $chk->execute([$studentCode]);
        if ((int)$chk->fetchColumn() > 0) {
            $studentCode .= '-' . random_int(10, 99);
        }

        $documents = [
            'Transcripts' => 'Verified',
            'Passport' => $passport !== '' ? 'Verified' : 'Pending',
            'SOP' => 'Pending',
            'Offer Letter' => $hasOffer ? 'Verified' : 'Missing',
            'Visa' => in_array($status, $approvedStages, true) ? 'Verified' : ($status === 'Visa Applied' ? 'Pending' : 'Missing'),
        ];

        $timeline = [
            [
                'date' => $today,
                'title' => "Application Logged ($status)",
                'detail' => "Created by $counselor for $university ($intake).",
                'status' => $status,
            ],
        ];

        $notes = [];
        if ($note !== '') {
            $notes[] = [
                'id' => 'n-' . time(),
                'author' => $counselor,
                'date' => $today,
                'text' => $note,
            ];
        }

        $stmt = $pdo->prepare("INSERT INTO student_placements
            (student_code, full_name, father_name, mother_name, date_of_birth, email, phone, address, passport_no, target_university, country, course, degree_level, intake, intake_month, submitted_month, counselor, status, offer_type, commission_usd, documents_json, timeline_json, notes_json, last_updated)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $studentCode,
            $name,
            $fatherName !== '' ? $fatherName : null,
            $motherName !== '' ? $motherName : null,
            $dob,
            $email,
            $phone,
            $address !== '' ? $address : null,
            $passport !== '' ? $passport : 'PA' . random_int(1000000, 9999999),
            $university,
            $country !== '' ? $country : 'UK',
            $course,
            $degreeLevel,
            $intake,
            $intakeMonth,
            $submittedMonth,
            $counselor,
            $status,
            $offerType,
            $commission,
            json_encode($documents),
            json_encode($timeline),
            json_encode($notes),
            $today,
        ]);

        $newId = (int)$pdo->lastInsertId();
        $row = $pdo->query("SELECT * FROM student_placements WHERE id = $newId")->fetch(PDO::FETCH_ASSOC);
        logPlacementActivity($pdo, "Added Placement Student #$studentCode", "$name -> $university");

        echo json_encode(['success' => true, 'student' => normalizePlacementRow($row)]);
        exit;
    }

    if ($action === 'update_status') {
        $id = (int)($payload['id'] ?? 0);
        $newStatus = trim((string)($payload['status'] ?? ''));
        if ($id <= 0 || !in_array($newStatus, getPlacementStatuses(), true)) {
            throw new Exception('Invalid placement ID or status.');
        }

        $stmt = $pdo->prepare('SELECT * FROM student_placements WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$row) {
            throw new Exception('Student placement record not found.');
        }

        $student = normalizePlacementRow($row);
        if ($student['status'] !== $newStatus) {
            $today = date('Y-m-d');
            $hasOffer = in_array($newStatus, $offerStages, true);
            $offerType = $hasOffer ? ($student['offer_type'] ?: 'Unconditional') : $student['offer_type'];

            $commission = $student['commission_usd'];
            if ($newStatus === 'Rejected') {
                $commission = 0;
            } elseif ($commission <= 0) {
                foreach (getPlacementUniversities() as $u) {
                    if ($u['name'] === $student['target_university']) {
                        $commission = $u['commission'];
                        break;
                    }
                }
                if ($commission <= 0) {
                    $commission = 2800;
                }
            }

            $docs = $student['documents'];
            if ($hasOffer) {
                $docs['Offer Letter'] = 'Verified';
            }
            if (in_array($newStatus, $approvedStages, true)) {
                $docs['Visa'] = 'Verified';
            } elseif ($newStatus === 'Visa Applied') {
                $docs['Visa'] = 'Pending';
            }

            $timeline = $student['timeline'];
            $timeline[] = [
                'date' => $today,
                'title' => "Status updated to $newStatus",
                'detail' => "Stage transitioned from {$student['status']} to $newStatus.",
                'status' => $newStatus,
            ];

            $upd = $pdo->prepare('UPDATE student_placements SET status = ?, offer_type = ?, commission_usd = ?, documents_json = ?, timeline_json = ?, last_updated = ? WHERE id = ?');
            $upd->execute([
                $newStatus,
                $offerType,
                $commission,
                json_encode($docs),
                json_encode($timeline),
                $today,
                $id,
            ]);

            logPlacementActivity($pdo, "Updated Placement {$student['student_code']}", "Status -> $newStatus");
        }

        $fresh = $pdo->prepare('SELECT * FROM student_placements WHERE id = ?');
        $fresh->execute([$id]);
        echo json_encode(['success' => true, 'student' => normalizePlacementRow($fresh->fetch(PDO::FETCH_ASSOC))]);
        exit;
    }

    if ($action === 'toggle_document') {
        $id = (int)($payload['id'] ?? 0);
        $docName = trim((string)($payload['doc_name'] ?? ''));
        if ($id <= 0 || $docName === '') {
            throw new Exception('Invalid document request.');
        }

        $stmt = $pdo->prepare('SELECT * FROM student_placements WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$row) {
            throw new Exception('Student record not found.');
        }

        $student = normalizePlacementRow($row);
        $docs = $student['documents'];
        $cycle = ['Verified', 'Pending', 'Missing'];
        $current = $docs[$docName] ?? 'Missing';
        $idx = array_search($current, $cycle, true);
        $next = $cycle[(($idx === false ? 0 : $idx) + 1) % count($cycle)];
        $docs[$docName] = $next;
        $today = date('Y-m-d');

        $upd = $pdo->prepare('UPDATE student_placements SET documents_json = ?, last_updated = ? WHERE id = ?');
        $upd->execute([json_encode($docs), $today, $id]);

        $fresh = $pdo->prepare('SELECT * FROM student_placements WHERE id = ?');
        $fresh->execute([$id]);
        echo json_encode(['success' => true, 'student' => normalizePlacementRow($fresh->fetch(PDO::FETCH_ASSOC))]);
        exit;
    }

    if ($action === 'add_note') {
        $id = (int)($payload['id'] ?? 0);
        $text = trim((string)($payload['text'] ?? ''));
        if ($id <= 0 || $text === '') {
            throw new Exception('Note content cannot be empty.');
        }

        $stmt = $pdo->prepare('SELECT * FROM student_placements WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$row) {
            throw new Exception('Student record not found.');
        }

        $student = normalizePlacementRow($row);
        $notes = $student['notes'];
        $today = date('Y-m-d');
        $notes[] = [
            'id' => 'n-' . time() . '-' . random_int(10, 99),
            'author' => $_SESSION['admin_email'] ?? 'Counselor',
            'date' => $today,
            'text' => $text,
        ];

        $upd = $pdo->prepare('UPDATE student_placements SET notes_json = ?, last_updated = ? WHERE id = ?');
        $upd->execute([json_encode($notes), $today, $id]);

        logPlacementActivity($pdo, "Added Placement Note {$student['student_code']}", substr($text, 0, 80));

        $fresh = $pdo->prepare('SELECT * FROM student_placements WHERE id = ?');
        $fresh->execute([$id]);
        echo json_encode(['success' => true, 'student' => normalizePlacementRow($fresh->fetch(PDO::FETCH_ASSOC))]);
        exit;
    }

    if ($action === 'delete_student') {
        $id = (int)($payload['id'] ?? 0);
        if ($id <= 0) {
            throw new Exception('Invalid student ID.');
        }
        $stmt = $pdo->prepare('DELETE FROM student_placements WHERE id = ?');
        $stmt->execute([$id]);
        logPlacementActivity($pdo, "Deleted Placement Record #$id");
        echo json_encode(['success' => true]);
        exit;
    }

    throw new Exception('Unsupported action requested.');
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
