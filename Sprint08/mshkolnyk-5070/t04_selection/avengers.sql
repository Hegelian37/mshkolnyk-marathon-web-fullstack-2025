USE ucode_web;

-- STRONGEST HERO
SELECT h.id, h.name, SUM(hp.power_points) AS total_power
FROM heroes h
JOIN heroes_powers hp ON h.id = hp.hero_id
GROUP BY h.id
ORDER BY total_power DESC, h.id ASC
LIMIT 1;

-- WEAKEST HERO
SELECT h.id, h.name, SUM(hp.power_points) AS total_defense
FROM heroes h
JOIN heroes_powers hp ON h.id = hp.hero_id
JOIN powers p ON hp.power_id = p.id
WHERE p.type = 'defense'
GROUP BY h.id
ORDER BY total_defense ASC, h.id ASC
LIMIT 1;

-- SORT AVENGERS
SELECT h.id, h.name, SUM(hp.power_points) AS total_power
FROM heroes h
JOIN heroes_powers hp ON h.id = hp.hero_id
JOIN heroes_teams ht ON h.id = ht.hero_id
JOIN teams t ON ht.team_id = t.id
WHERE t.name = 'Avengers'
GROUP BY h.id
HAVING COUNT(DISTINCT ht.team_id) = 1
ORDER BY total_power DESC;

-- SORT TEAMS
SELECT t.name AS team_name, SUM(hp.power_points) AS total_team_power
FROM teams t
JOIN heroes_teams ht ON t.id = ht.team_id
JOIN heroes h ON ht.hero_id = h.id
JOIN heroes_powers hp ON h.id = hp.hero_id
WHERE t.name IN ('Avengers', 'Hydra')
GROUP BY t.name
ORDER BY total_team_power ASC;
