-- Seed Data for AI Student Tutor Pilot
-- Run against AiStudentTutor SQL Database in staging/production

-- Seed Subjects
INSERT INTO Subjects (Id, Name, Description, CreatedAt) VALUES
(NEWID(), 'Mathematics', 'Mathematics covering algebra, geometry, trigonometry, and calculus', GETUTCDATE()),
(NEWID(), 'Science', 'Science covering physics, chemistry, and biology', GETUTCDATE()),
(NEWID(), 'English', 'English language, grammar, and literature', GETUTCDATE()),
(NEWID(), 'Social Studies', 'History, geography, civics, and economics', GETUTCDATE());

-- Seed Chapters (Grade 10)
INSERT INTO Chapters (Id, SubjectId, Name, Description, Grade, Language, CreatedAt) VALUES
(NEWID(), (SELECT TOP 1 Id FROM Subjects WHERE Name='Mathematics'), 'Quadratic Equations', 'Solving quadratic equations using factorization, completing the square, and quadratic formula', 10, 'English', GETUTCDATE()),
(NEWID(), (SELECT TOP 1 Id FROM Subjects WHERE Name='Mathematics'), 'Trigonometry', 'Introduction to trigonometric ratios, identities, and applications', 10, 'English', GETUTCDATE()),
(NEWID(), (SELECT TOP 1 Id FROM Subjects WHERE Name='Science'), 'Photosynthesis', 'The process of photosynthesis, chemical equation, and factors affecting it', 10, 'English', GETUTCDATE()),
(NEWID(), (SELECT TOP 1 Id FROM Subjects WHERE Name='Science'), 'Chemical Reactions', 'Types of chemical reactions, balancing equations, and rate of reaction', 10, 'English', GETUTCDATE()),
(NEWID(), (SELECT TOP 1 Id FROM Subjects WHERE Name='English'), 'Grammar - Tenses', 'Present, past, and future tenses with examples and exercises', 10, 'English', GETUTCDATE()),
(NEWID(), (SELECT TOP 1 Id FROM Subjects WHERE Name='Social Studies'), 'Indian Independence Movement', 'Key events, leaders, and timeline of the Indian independence movement', 10, 'English', GETUTCDATE());

-- Seed Sample Questions
INSERT INTO Questions (Id, ChapterId, Type, Text, Points, CorrectAnswer, Options, CreatedAt) VALUES
(NEWID(), (SELECT TOP 1 Id FROM Chapters WHERE Name='Photosynthesis'), 'MCQ', 'What is the primary function of chlorophyll?', 1, 'A',
 '[{"Label":"A","Text":"Absorb light energy"},{"Label":"B","Text":"Produce oxygen"},{"Label":"C","Text":"Transport water"},{"Label":"D","Text":"Store glucose"}]',
 GETUTCDATE()),
(NEWID(), (SELECT TOP 1 Id FROM Chapters WHERE Name='Photosynthesis'), 'MCQ', 'Which gas is released during photosynthesis?', 1, 'B',
 '[{"Label":"A","Text":"Nitrogen"},{"Label":"B","Text":"Oxygen"},{"Label":"C","Text":"Carbon Dioxide"},{"Label":"D","Text":"Hydrogen"}]',
 GETUTCDATE()),
(NEWID(), (SELECT TOP 1 Id FROM Chapters WHERE Name='Quadratic Equations'), 'MCQ', 'What is the discriminant of x^2 - 5x + 6 = 0?', 1, 'A',
 '[{"Label":"A","Text":"1"},{"Label":"B","Text":"25"},{"Label":"C","Text":"-1"},{"Label":"D","Text":"0"}]',
 GETUTCDATE());

PRINT 'Seed data inserted successfully. All data stored in SQL Server.';
