<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

// Connexion à la base de données
$db = new mysqli('localhost', 'u633372464_admin', 'votre_mot_de_passe', 'u633372464_FicheBriefing');

if ($db->connect_error) {
    die(json_encode(['error' => 'Erreur de connexion à la base de données']));
}

// Récupération du token
$token = $_GET['token'];

if (!$token || strlen($token) !== 8) {
    die(json_encode(['error' => 'Token invalide']));
}

// Préparation et exécution de la requête
$stmt = $db->prepare("SELECT data FROM briefings WHERE token = ?");
$stmt->bind_param("s", $token);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    echo json_encode(['success' => true, 'data' => json_decode($row['data'])]);
} else {
    echo json_encode(['error' => 'Briefing non trouvé']);
}

$stmt->close();
$db->close();
?>