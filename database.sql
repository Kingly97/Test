-- Base de données dédiée exclusivement à un exercice pédagogique contrôlé.
-- Conçue pour stocker uniquement des participations fictives et horodatées.

CREATE DATABASE IF NOT EXISTS phishing_awareness_demo
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE phishing_awareness_demo;

CREATE TABLE IF NOT EXISTS participations_fictives (
    participation_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    pseudonyme_fictif VARCHAR(100) NOT NULL,
    mot_de_passe_demo VARCHAR(255) NOT NULL,
    date_heure_soumission TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_date_heure_soumission (date_heure_soumission)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
