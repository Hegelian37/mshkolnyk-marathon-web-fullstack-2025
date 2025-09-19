USE ucode_web;

ALTER TABLE races AUTO_INCREMENT = 1;
ALTER TABLE teams AUTO_INCREMENT = 1;
ALTER TABLE powers AUTO_INCREMENT = 1;

INSERT INTO races (name) VALUES 
('Human'), ('Kree'), ('Asgardian'), ('Xenthosian');

INSERT INTO teams (name) VALUES 
('Avengers'), ('Hydra'), ('Guardians');

INSERT INTO powers (name, type) VALUES 
('bloody fist', 'attack'),
('iron shield', 'defense'),
('lightning strike', 'attack'),
('energy blast', 'attack');

INSERT INTO heroes (name, description, class_role, race_id) VALUES
('Kaelar Voss', 'Renegade Kree strategist with psionic shields.', 'tankman', 2),
('Varina Sol', 'Asgardian healer channeling cosmic light.', 'healer', 3),
('Carol Danvers', 'Former U.S. Air Force pilot with cosmic powers.', 'dps', 2),
('Loki', 'God of mischief from Asgard.', 'tankman', 3),
('Galrana', 'Xenthosian warrior healer.', 'healer', 4);

INSERT INTO heroes_teams (hero_id, team_id)
SELECT id, 1 FROM heroes WHERE name = 'Kaelar Voss'
UNION ALL
SELECT id, 3 FROM heroes WHERE name = 'Varina Sol'
UNION ALL
SELECT id, 1 FROM heroes WHERE name = 'Carol Danvers'
UNION ALL
SELECT id, 2 FROM heroes WHERE name = 'Carol Danvers'
UNION ALL
SELECT id, 1 FROM heroes WHERE name = 'Loki'
UNION ALL
SELECT id, 1 FROM heroes WHERE name = 'Galrana'
UNION ALL
SELECT id, 3 FROM heroes WHERE name = 'Galrana';

INSERT INTO heroes_powers (hero_id, power_id, power_points)
SELECT id, 2, 190 FROM heroes WHERE name = 'Kaelar Voss'
UNION ALL
SELECT id, 4, 210 FROM heroes WHERE name = 'Varina Sol'
UNION ALL
SELECT id, 4, 150 FROM heroes WHERE name = 'Carol Danvers'
UNION ALL
SELECT id, 3, 250 FROM heroes WHERE name = 'Loki'
UNION ALL
SELECT id, 1, 110 FROM heroes WHERE name = 'Galrana';
