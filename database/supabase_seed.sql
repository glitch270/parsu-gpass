-- Seed data for Supabase (run after supabase_schema.sql)
-- Owners are found by school_id, so auto-generated IDs do not matter.

INSERT INTO applicant_profiles (school_id, first_name, last_name) VALUES
('STUD-2024-0012', 'Juan',  'Dela Cruz'),
('EMP-2018-0481',  'Maria', 'Reyes'),
('STUD-2023-0145', 'Ana',   'Lopez'),
('STUD-2022-0320', 'Mark',  'Villanueva'),
('EMP-2015-0237',  'Liza',  'Bautista')
ON CONFLICT (school_id) DO NOTHING;

INSERT INTO vehicles (applicant_id, vehicle_type, year_model, plate_number, color, license_number)
SELECT a.applicant_id, s.vehicle_type, s.year_model, s.plate_number, s.color, s.license_number
FROM (VALUES
 ('STUD-2024-0012','Motorcycle',2020,'NBA 4821','Black','N02-21-004512'),
 ('STUD-2024-0012','Motorcycle',2018,'NAZ 1937','Red','N02-21-004512'),
 ('STUD-2024-0012','Motorcycle',2022,'NHB 5509','Blue','N02-21-004512'),
 ('EMP-2018-0481','Car',2017,'ABC 1234','White','N04-15-009873'),
 ('EMP-2018-0481','Car',2021,'DAK 5678','Silver','N04-15-009873'),
 ('EMP-2018-0481','Motorcycle',2019,'NCE 2290','Gray','N04-15-009873'),
 ('STUD-2023-0145','Motorcycle',2022,'NDK 7345','Blue','N01-22-015620'),
 ('STUD-2023-0145','Motorcycle',2016,'NAG 6012','Black','N01-22-015620'),
 ('STUD-2023-0145','Tricycle',2015,'123 ABC','Yellow',NULL),
 ('STUD-2022-0320','Car',2019,'EBK 9087','Black','N03-19-021144'),
 ('STUD-2022-0320','Motorcycle',2023,'NFR 3318','Orange','N03-19-021144'),
 ('STUD-2022-0320','Van',2014,'UVA 4456','White','N03-19-021144'),
 ('EMP-2015-0237','Car',2020,'DDT 2671','Red','N05-12-003987'),
 ('EMP-2015-0237','Motorcycle',2021,'NGH 8804','Silver','N05-12-003987'),
 ('EMP-2015-0237','SUV',2018,'AAP 3925','Maroon','N05-12-003987')
) AS s(school_id, vehicle_type, year_model, plate_number, color, license_number)
JOIN applicant_profiles a ON a.school_id = s.school_id
WHERE NOT EXISTS (SELECT 1 FROM vehicles v WHERE v.plate_number = s.plate_number);

ALTER TABLE vehicles ALTER COLUMN applicant_id SET NOT NULL;
