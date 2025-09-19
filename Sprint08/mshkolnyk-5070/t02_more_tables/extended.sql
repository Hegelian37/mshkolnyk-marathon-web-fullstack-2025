USE ucode_web;

-- DROP TABLES IF EXISTS (to safely rerun the script)
DROP TABLE IF EXISTS heroes_teams;
DROP TABLE IF EXISTS heroes_powers;
DROP TABLE IF EXISTS teams;
DROP TABLE IF EXISTS powers;
DROP TABLE IF EXISTS races;

CREATE TABLE races (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL UNIQUE
);

ALTER TABLE heroes
ADD COLUMN race_id INT NULL,
ADD CONSTRAINT fk_heroes_race
    FOREIGN KEY (race_id) REFERENCES races(id) ON DELETE SET NULL;

CREATE TABLE powers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    type ENUM('attack', 'defense') NOT NULL
);

CREATE TABLE heroes_powers (
    hero_id INT,
    power_id INT,
    power_points INT NOT NULL,
    PRIMARY KEY (hero_id, power_id),
    FOREIGN KEY (hero_id) REFERENCES heroes(id) ON DELETE CASCADE,
    FOREIGN KEY (power_id) REFERENCES powers(id) ON DELETE CASCADE
);

CREATE TABLE teams (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE heroes_teams (
    hero_id INT,
    team_id INT,
    PRIMARY KEY (hero_id, team_id),
    FOREIGN KEY (hero_id) REFERENCES heroes(id) ON DELETE CASCADE,
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE
);
