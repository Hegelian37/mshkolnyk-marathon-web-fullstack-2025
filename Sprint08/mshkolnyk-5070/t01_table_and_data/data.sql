USE ucode_web;

ALTER TABLE heroes AUTO_INCREMENT = 1;

INSERT INTO heroes (name, description, class_role) VALUES
('Iron Man', 'Genius inventor in a powered suit of armor.', 'dps'),
('Captain America', 'Super soldier with an indestructible shield.', 'tankman'),
('Thor', 'Asgardian god of thunder wielding Mjolnir.', 'dps'),
('Hulk', 'Green-skinned powerhouse with immense strength.', 'tankman'),
('Doctor Strange', 'Master of the mystic arts and protector of Earth.', 'healer'),
('Groot', 'Flora colossus with regenerative powers.', 'tankman'),
('Rocket Raccoon', 'Genetically modified raccoon with heavy firepower.', 'dps'),
('Star-Lord', 'Leader of the Guardians, skilled in combat and tactics.', 'dps'),
('Nova Prime', 'Commander of Xandarian Nova Corps with energy powers.', 'healer'),
('Zylar', 'Alien warrior from planet Xenthos with plasma blade skills.', 'dps');
