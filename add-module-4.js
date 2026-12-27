const db = require("./database");
const fs = require("node:fs");

const makeNotes = (coreIdea, concepts, questions) => ({
    coreIdea,
    sections: concepts.map(([title, explanation, example]) => ({
        type: "concept",
        title,
        explanation,
        example
    })),
    takeaways: concepts.map(([title, explanation]) =>
        `${title} — ${explanation.split(". ")[0]}.`
    ),
    questions: questions.map(([question, options, correct, explanation]) => ({
        question, options, correct, explanation
    }))
});

const lessons = [
    {
        number: "4.1",
        title: "Everything You Were Told About Studying Is Wrong",
        notes: makeNotes(
            "Studying can feel productive even when little is remembered. Real learning becomes visible when you can explain or use an idea without looking at your notes.",
            [
                ["Recognition vs Retrieval",
                 "Recognition means an answer looks familiar when you see it. Retrieval means producing the answer from memory. Recognition alone can make you overestimate your understanding.",
                 "You recognise a formula on a slide but cannot write it in an exam."],

                ["The Illusion of Mastery",
                 "Repeated reading makes information easier to process. This ease can feel like knowledge even when you cannot explain the topic independently.",
                 "After reading a chapter four times, close it and try explaining its main idea."],

                ["Rereading and Highlighting",
                 "Rereading can help clarify difficult ideas. Highlighting can identify important information. Both become weak study habits when you never test yourself.",
                 "Turn a highlighted definition into a question and answer it with the book closed."],

                ["Why Cramming Fades",
                 "Cramming puts many repetitions close together. It can help immediate performance, but knowledge often fades quickly without later review.",
                 "Study a topic today, revisit it tomorrow and test yourself again after several days."],

                ["Better Study Methods",
                 "Active recall makes you retrieve information. Spacing spreads practice over time. Interleaving mixes related problem types so you practise choosing the right method.",
                 "Mix loop, array and function problems instead of solving ten identical loop problems."],

                ["Build a Study Plan",
                 "Choose a specific topic, attempt a task without notes, check your answer and schedule another attempt. Measure what you can produce.",
                 "Read about sorting, trace an example from memory and repeat the trace three days later."]
            ],
            [
                ["What is retrieval?", ["Recognising a page", "Producing an answer from memory", "Highlighting"], 1,
                 "Retrieval means bringing knowledge back without seeing the answer."],
                ["Why can rereading feel effective?", ["It increases familiarity", "It guarantees mastery", "It removes forgetting"], 0,
                 "Familiarity can create an illusion of mastery."],
                ["Which method spreads practice over days?", ["Cramming", "Spacing", "Highlighting"], 1,
                 "Spacing separates study sessions over time."]
            ]
        )
    },
    {
        number: "4.2",
        title: "How Memory Actually Works?",
        notes: makeNotes(
            "Memory involves attention, working memory and long-term knowledge. Organising information into meaningful chunks helps you manage mental effort.",
            [
                ["Sensory Memory",
                 "Sensory memory briefly holds sights and sounds. Attention selects some of this information for deeper processing.",
                 "You hear many sounds in a classroom but focus on your teacher's explanation."],

                ["Working Memory",
                 "Working memory temporarily holds and manipulates information. Its capacity is limited, especially when the material is unfamiliar.",
                 "Calculating 23 × 4 mentally requires holding intermediate results."],

                ["Long-Term Memory",
                 "Long-term memory stores knowledge, skills and experiences over time. Retrieval brings relevant knowledge back into working memory.",
                 "Remembering a familiar loop helps you understand a new program."],

                ["Cognitive Load",
                 "Intrinsic load comes from the topic's complexity relative to your knowledge. Extraneous load comes from confusing presentation. Germane effort helps build useful understanding.",
                 "A clear recursion diagram reduces clutter while tracing calls builds understanding."],

                ["Chunking",
                 "Chunking groups related details into meaningful units. Familiar structures reduce the number of separate elements you must manage.",
                 "Group a program into input, processing and output."],

                ["Reduce Overload",
                 "Break complex ideas into stages, remove distractions and connect new material to what you already know. Keep useful challenges such as explaining and applying ideas.",
                 "Study one function at a time before tracing a complete program."]
            ],
            [
                ["Which memory holds information briefly while you work?", ["Working memory", "Long-term memory", "Sensory memory"], 0,
                 "Working memory actively holds and processes information."],
                ["A confusing slide creates which load?", ["Intrinsic", "Extraneous", "Germane"], 1,
                 "Unnecessary presentation difficulties create extraneous load."],
                ["What is chunking?", ["Skipping details", "Grouping related information", "Repeating every word"], 1,
                 "Chunks organise several details into meaningful units."]
            ]
        )
    },
    {
        number: "4.3",
        title: "Active Recall Changes Everything",
        notes: makeNotes(
            "Active recall strengthens access to knowledge by making you produce answers from memory. Check each attempt and repair mistakes.",
            [
                ["The Testing Effect",
                 "Retrieving an answer can strengthen later memory. A practice test is a learning activity when you attempt answers and receive useful feedback.",
                 "Close your notes and explain the difference between an array and a list."],

                ["Free Recall",
                 "Write or speak everything you remember about a topic without prompts. This reveals the overall shape of your knowledge.",
                 "Close a chapter and create a rough concept map."],

                ["Cued Recall",
                 "Use a specific question or hint to guide your memory without showing the answer.",
                 "Ask yourself what three conditions a loop needs."],

                ["Practice Testing",
                 "Solve questions similar to the tasks you will face later. Application questions check whether you can use knowledge in a new situation.",
                 "Trace a new program without looking at a worked solution."],

                ["Feedback Loop",
                 "Attempt, check, identify the gap, correct it and try again later. Simply reading the answer after a mistake does not confirm that you can retrieve it.",
                 "If you miss a loop condition, review it and retrace the program from memory."],

                ["Design Good Prompts",
                 "A useful prompt says what to produce and how to check it. Start with manageable questions and increase difficulty as your understanding grows.",
                 "Replace 'study sorting' with 'trace merge sort on eight values and explain each merge'."]
            ],
            [
                ["Which is active recall?", ["Reading a solution", "Explaining with notes closed", "Highlighting"], 1,
                 "Active recall requires generating an answer from memory."],
                ["What should follow a wrong attempt?", ["Ignore it", "Check and correct it", "Always stop studying"], 1,
                 "Feedback helps correct missing or inaccurate knowledge."],
                ["Which is a specific retrieval prompt?", ["Study programming", "Read chapter", "Trace this loop and explain its output"], 2,
                 "A specific task makes the result easier to check."]
            ]
        )
    },
    {
        number: "4.4",
        title: "Spaced Repetition and Interleaving",
        notes: makeNotes(
            "Spacing helps knowledge last by revisiting it over time. Interleaving improves your ability to distinguish related ideas and choose an appropriate method.",
            [
                ["Spacing",
                 "Spacing means distributing study sessions across time. Some forgetting between sessions makes retrieval require effort and helps strengthen access when corrected.",
                 "Review a topic on days 1, 3, 7 and 14, adjusting the gaps to your performance."],

                ["Spaced Repetition",
                 "Repeatedly retrieve material at separated intervals. Review difficult material sooner and give well-known material longer gaps.",
                 "Review a difficult flashcard tomorrow and a familiar one next week."],

                ["Blocked Practice",
                 "Blocked practice repeats one problem type in a row. It can help introduce a new procedure, but the next method is already obvious.",
                 "Solve ten similar equations using the same method."],

                ["Interleaving",
                 "Interleaving mixes related problem types. You must identify the problem and select the method before solving it.",
                 "Mix problems requiring addition, percentages and ratios."],

                ["Spacing vs Interleaving",
                 "Spacing controls when you return to material. Interleaving controls which related topics you practise together. Both can be combined.",
                 "On Friday, solve a mixed set of problems first studied on Monday."],

                ["Make a Review Schedule",
                 "Learn the basics first, schedule short reviews and use mixed questions once you understand each method. Check errors to decide what needs another review.",
                 "Practise arrays today, revisit tomorrow and mix array and function questions later."]
            ],
            [
                ["Spacing changes what?", ["Time between reviews", "Font size", "Number of headings"], 0,
                 "Spacing distributes practice across time."],
                ["Interleaving helps you practise what?", ["Only speed", "Choosing between related methods", "Copying answers"], 1,
                 "Mixed practice requires identifying which method fits."],
                ["What can you do for a difficult topic?", ["Never revisit it", "Review sooner and check recall", "Only highlight it"], 1,
                 "Shorter review gaps can help when retrieval is still weak."]
            ]
        )
    },
    {
        number: "4.5",
        title: "The Difference Between Doing and Improving",
        notes: makeNotes(
            "Doing a task repeatedly does not always improve skill. Deliberate practice targets a specific weakness with focused effort and timely feedback.",
            [
                ["Deliberate Practice",
                 "Deliberate practice aims at a specific skill that needs improvement. You work on a manageable challenge, check performance and adjust the next attempt.",
                 "Practise writing correct base cases instead of repeatedly copying full recursive programs."],

                ["Four Ingredients",
                 "Effective targeted practice uses a clear goal, focused attention, feedback and a challenge just beyond your current comfort. These work together to guide improvement.",
                 "Trace five loops, check each output and correct the particular step you repeatedly miss."],

                ["Growth Mindset",
                 "A growth mindset treats ability as something that can develop through effective practice, feedback and support. It does not mean effort alone guarantees success.",
                 "Instead of saying 'I cannot code', identify the syntax you need to practise."],

                ["Fixed Mindset",
                 "A fixed mindset treats ability as a stable trait. It can make mistakes feel like proof that you lack talent and encourage you to avoid challenges.",
                 "After a low quiz score, examine missed concepts before judging your ability."],

                ["Confidence and Skill",
                 "Early confidence can exceed actual skill because beginners may not yet recognise their gaps. As understanding grows, confidence may temporarily fall before becoming better calibrated.",
                 "A beginner thinks recursion is easy until tracing nested calls reveals missing knowledge."],

                ["Use Feedback",
                 "Find a repeated error, practise that component, check the result and repeat. The goal is measurable improvement.",
                 "If off-by-one errors recur, practise choosing loop boundaries and test small inputs."]
            ],
            [
                ["What makes practice deliberate?", ["Repeating without checking", "Targeted goals and feedback", "Studying longer only"], 1,
                 "Deliberate practice targets a weakness and uses feedback."],
                ["What does a growth mindset support?", ["Avoiding mistakes", "Improving through strategies and feedback", "Assuming effort always works"], 1,
                 "Skills can develop through effective practice and support."],
                ["What should you do after a repeated error?", ["Target the weak step", "Ignore it", "Repeat the whole task unchanged"], 0,
                 "Focused practice helps repair the specific weakness."]
            ]
        )
    },
    {
        number: "4.6",
        title: "Learning by Design",
        notes: makeNotes(
            "Effective learning combines understanding, chunking, retrieval, feedback, spacing and targeted practice. Judge study methods using evidence from both immediate and delayed performance.",
            [
                ["Understand Before Recall",
                 "First make sense of the material and organise it. Then close the source, retrieve the idea, check it and try again.",
                 "Understand the base case of recursion before tracing a recursive function independently."],

                ["Compare Study Methods",
                 "Passive rereading builds familiarity. Active recall requires producing and checking answers. Spaced and chunked recall divides material into meaningful parts and revisits them after gaps.",
                 "Compare reading a passage twice with recalling each section and checking it."],

                ["Choose the Right Strategy",
                 "Use chunking for overload, recall for weak retrieval, spacing for forgetting, interleaving for confusing similar methods and deliberate practice for repeated errors.",
                 "Mix recursion and iteration problems when you struggle to choose between them."],

                ["Useful Difficulty",
                 "A challenge is useful when it strengthens a skill you need and allows correction. Confusing instructions, missing prerequisites or exhaustion may create unhelpful difficulty.",
                 "A closed-book explanation can be challenging and useful; unreadable notes need fixing."],

                ["Fair Experiments",
                 "To compare study methods, keep material, time, questions and scoring similar. Random assignment can reduce selection bias. Record how the methods felt as well as test performance.",
                 "Give groups the same unfamiliar passage and test after equal study time."],

                ["Interpret Results Carefully",
                 "One score cannot prove a method is always best. Prior knowledge, sleep, attention and test design can affect results. A delayed test helps measure retention.",
                 "Two groups may average 8 but have very different score ranges."],

                ["Seven-Day Learning Plan",
                 "Correct errors today, retrieve tomorrow, mix related questions on day three and test again on day seven. Adjust the plan using results.",
                 "Use a weekly study plan for arrays and functions before a module exam."]
            ],
            [
                ["What does an immediate test measure?", ["Permanent memory", "Current access to knowledge", "Intelligence"], 1,
                 "A delayed test is needed to investigate longer-term retention."],
                ["What makes a comparison fairer?", ["Different test difficulty", "Similar time and questions", "Ignoring prior knowledge"], 1,
                 "Keeping conditions similar helps isolate the study method."],
                ["Which difficulty is useful?", ["Unreadable notes", "Unclear instructions", "Retrieving and correcting an answer"], 2,
                 "Retrieval with feedback directly practises the learning goal."]
            ]
        )
    }
];

const revision = {
    moduleId: 4,
    title: "Psychology of Learning",
    coreIdea: "Learn how memory works and design study sessions that build lasting understanding. Combine meaningful organisation, active recall, spacing, interleaving and focused practice.",
    concepts: [
        {
            title: "Recognition vs Retrieval",
            meaning: "Recognition feels familiar. Retrieval produces an answer without the source.",
            example: "Explain a definition with your notes closed."
        },
        {
            title: "Working Memory",
            meaning: "A limited workspace for holding and processing information.",
            example: "Tracking values while tracing a loop."
        },
        {
            title: "Chunking",
            meaning: "Grouping related details into meaningful units.",
            example: "Organise a program into input, processing and output."
        },
        {
            title: "Cognitive Load",
            meaning: "Mental demands include topic complexity, unnecessary presentation difficulty and effort that builds understanding.",
            example: "Use a clear diagram and then explain its steps."
        },
        {
            title: "Active Recall",
            meaning: "Retrieve an answer, check it, correct gaps and try again.",
            example: "Answer a flashcard before turning it over."
        },
        {
            title: "Spacing",
            meaning: "Review material across separated sessions.",
            example: "Review on days 1, 3 and 7."
        },
        {
            title: "Interleaving",
            meaning: "Mix related problem types to practise choosing the correct method.",
            example: "Mix array and loop exercises."
        },
        {
            title: "Deliberate Practice",
            meaning: "Target a specific weakness with focus, challenge and feedback.",
            example: "Practise loop boundaries after repeated errors."
        },
        {
            title: "Growth Mindset",
            meaning: "Treat skills as developable through effective strategies, practice and support.",
            example: "Use a low score to identify what to improve."
        },
        {
            title: "Learning Experiment",
            meaning: "Compare methods under similar conditions and consider limitations.",
            example: "Compare recall scores immediately and after a week."
        }
    ],
    goldenPoints: [
        "Familiarity does not guarantee recall.",
        "Working memory has limits.",
        "Chunking gives information meaningful structure.",
        "Retrieve first, then check and correct.",
        "Spacing controls when you review.",
        "Interleaving controls which related tasks you mix.",
        "Deliberate practice targets weaknesses.",
        "A single test score cannot prove a method always works.",
        "Use delayed tests to check lasting learning."
    ]
};

const moduleRecord = db.prepare(`
    SELECT id FROM modules
    WHERE subject_id = ? AND module_number = ?
`).get(1, 4);

if (!moduleRecord) {
    throw new Error("Module 4 was not found for subject 1.");
}

revision.moduleId = moduleRecord.id;

const findLesson = db.prepare(`
    SELECT id FROM lessons WHERE module_id = ? AND lesson_number = ?
`);

const insertLesson = db.prepare(`
    INSERT INTO lessons (module_id, lesson_number, title, summary)
    VALUES (?, ?, ?, ?)
`);

const updateLesson = db.prepare(`
    UPDATE lessons SET title = ?, summary = ? WHERE id = ?
`);

const saveRevision = db.prepare(`
    INSERT INTO module_notes (module_id, content)
    VALUES (?, ?)
    ON CONFLICT(module_id)
    DO UPDATE SET content = excluded.content
`);

const lessonData = require("./lesson-data.json");
const revisionData = require("./module-revisions.json");

function upsert(array, key, value) {
    const index = array.findIndex(item => item[key] === value[key]);
    if (index === -1) array.push(value);
    else array[index] = value;
}

const savedLessons = [];

db.exec("BEGIN");

try {
    for (const lesson of lessons) {
        const existing = findLesson.get(moduleRecord.id, lesson.number);
        let id;

        if (existing) {
            id = existing.id;
            updateLesson.run(lesson.title, JSON.stringify(lesson.notes), id);
        } else {
            const result = insertLesson.run(
                moduleRecord.id,
                lesson.number,
                lesson.title,
                JSON.stringify(lesson.notes)
            );
            id = Number(result.lastInsertRowid);
        }

        savedLessons.push({ lessonId: id, notes: lesson.notes });
    }

    saveRevision.run(moduleRecord.id, JSON.stringify(revision));
    db.exec("COMMIT");
} catch (error) {
    db.exec("ROLLBACK");
    throw error;
}

for (const lesson of savedLessons) {
    upsert(lessonData, "lessonId", lesson);
}

upsert(revisionData, "moduleId", revision);

for (const [file, data] of [
    ["lesson-data.json", lessonData],
    ["module-revisions.json", revisionData]
]) {
    fs.copyFileSync(file, `${file}.backup-${Date.now()}`);
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

for (const lesson of lessons) {
    console.log(`${lesson.number} saved!`);
}

console.log("Module 4 revision saved!");
db.close();