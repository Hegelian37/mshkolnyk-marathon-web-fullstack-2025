-- TEAMS
SELECT heroes.name AS hero_name, teams.name AS team_name
FROM heroes
LEFT JOIN heroes_teams ON heroes.id = heroes_teams.hero_id
LEFT JOIN teams ON heroes_teams.team_id = teams.id;

-- POWERS
SELECT heroes.name AS hero_name, GROUP_CONCAT(powers.name ORDER BY powers.name) AS heroes_powers
FROM powers
LEFT JOIN heroes_powers ON powers.id = heroes_powers.power_id
LEFT JOIN heroes ON heroes_powers.hero_id = heroes.id
GROUP BY heroes.id;

-- TEAMS AND POWERS
SELECT heroes.name AS hero_name, GROUP_CONCAT(powers.name ORDER BY powers.name) AS heroes_powers, teams.name AS team_name
FROM heroes
JOIN heroes_powers ON heroes.id = heroes_powers.hero_id
JOIN powers ON heroes_powers.power_id = powers.id
JOIN heroes_teams ON heroes.id = heroes_teams.hero_id
JOIN teams ON heroes_teams.team_id = teams.id
GROUP BY heroes.id, teams.id;
