const db = require("./database");

db.exec(`
    INSERT OR IGNORE INTO semesters (id, name)
    VALUES
        (1, 'Semester 1'),
        (2, 'Semester 2');

    INSERT OR IGNORE INTO subjects (id, semester_id, name)
    VALUES
        (1, 1, 'Thinking and Learning Foundations'),
        (2, 1, 'Computing Systems & Development Tools'),
        (3, 1, 'Problem Solving Using Programming'),
        (4, 1, 'System Design Basics'),
        (5, 1, 'Front-end Web Development'),
        (6, 1, 'Foundations of Generative AI'),
        (7, 1, 'Professional Communication & AI Collaboration');

    INSERT OR IGNORE INTO modules
        (id, subject_id, title, module_number)
    VALUES
        (1, 1, 'Inside Your Mind', 1),
        (2, 1, 'Blind Spots of Thinking', 2),
        (3, 1, 'Art of Clear Thinking', 3),
        (4, 1, 'Psychology of Learning', 4),
        (5, 1, 'The Learning Blueprint', 5);

    INSERT OR IGNORE INTO lessons
        (id, module_id, lesson_number, title)
    VALUES
        (1, 1, '1.1', 'Orientation: Your Mind, Your Operating Manual'),
        (2, 1, '1.2', 'Wait, Is That Really How You Think?'),
        (3, 1, '1.3', 'Your Brain Runs on Predictions'),
        (4, 1, '1.4', 'What You See Is All There Is'),
        (5, 1, '1.5', 'The Stories Your Mind Tells You'),
        (6, 1, '1.6', 'When Should You Trust Your Intuition?'),
        (7, 1, '1.7', 'Slow Thinking Is a Superpower'),
        (8, 1, '1.8', 'The Brain Behind Your Decisions');
`);

console.log("Semester 1 data added successfully!");

db.exec(`
    INSERT INTO modules (subject_id, title, module_number)
    SELECT id, 'Blind Spots of Thinking', 2
    FROM subjects
    WHERE id = 1
    AND NOT EXISTS (
        SELECT 1 FROM modules
        WHERE subject_id = 1 AND module_number = 2
    );
`);

const module2 = db.prepare(`
    SELECT id FROM modules
    WHERE subject_id = 1 AND module_number = 2
`).get();

const module2Lessons = [
    ["2.1", "You Are Not as Rational as You Think"],
    ["2.2", "Why You Can't Let Go?"],
    ["2.3", "The Stories We Tell to Stay Comfortable"],
    ["2.4", "Luck in Disguise"],
    ["2.5", "Biases That Come From Comparing Yourself to Others"],
    ["2.6", "The Conjunction Fallacy and Other Traps of Probability"],
    ["2.7", "Seeing Your Blind Spots"]
];

const insertLesson = db.prepare(`
    INSERT INTO lessons (module_id, lesson_number, title)
    SELECT ?, ?, ?
    WHERE NOT EXISTS (
        SELECT 1 FROM lessons
        WHERE module_id = ? AND lesson_number = ?
    )
`);

for (const [number, title] of module2Lessons) {
    insertLesson.run(
        module2.id, number, title,
        module2.id, number
    );
}

console.log("Module 2 and its lessons are registered!");

db.exec(`
    INSERT INTO modules (subject_id, title, module_number)
    SELECT 1, 'Art of Clear Thinking', 3
    WHERE NOT EXISTS (
        SELECT 1 FROM modules
        WHERE subject_id = 1 AND module_number = 3
    );
`);

const module3 = db.prepare(`
    SELECT id FROM modules
    WHERE subject_id = 1 AND module_number = 3
`).get();

const module3Lessons = [
    ["3.1", "Building Arguments That Hold Up"],
    ["3.2", "The Reasoning Mistakes We All Make"],
    ["3.3", "Statistics That Lie Without Lying"],
    ["3.4", "The SIFT Approach to Smart Reading"],
    ["3.5", "When AI Sounds Right and Is Wrong?"],
    ["3.6", "The Truth Behind the Claim"]
];

const insertModule3Lesson = db.prepare(`
    INSERT INTO lessons (module_id, lesson_number, title)
    SELECT ?, ?, ?
    WHERE NOT EXISTS (
        SELECT 1 FROM lessons
        WHERE module_id = ? AND lesson_number = ?
    )
`);

for (const [number, title] of module3Lessons) {
    insertModule3Lesson.run(
        module3.id, number, title,
        module3.id, number
    );
}

console.log("Art of Clear Thinking lessons registered!");