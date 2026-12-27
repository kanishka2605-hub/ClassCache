const db = require("./database");
const fs = require("node:fs");

const concept = (title, explanation, example) => ({
    type: "concept", title, explanation, example
});

const comparison = (title, cards) => ({
    type: "comparison",
    title,
    cards: cards.map(([title, explanation, example]) => ({
        title, explanation, example
    }))
});

const worked = (title, explanation, example) => ({
    type: "worked-example", title, explanation, example
});

const quiz = (question, options, correct, explanation) => ({
    question, options, correct, explanation
});

const lessons = [
    {
        number: "5.1",
        title: "The System Behind Every Successful Learner",
        notes: {
            coreIdea: "A successful learner builds a system that connects meaningful goals, small habits, feedback and regular improvement. When a plan fails, inspect the system and repair the weak part.",
            sections: [
                concept(
                    "Your Personal Learning System",
                    "A learning system has four connected parts. Direction tells you what you want to achieve. Repeatable behaviour makes you practise. Feedback tells you whether you improved. Adjustment helps you change a plan that is not working.",
                    "Your goal is to solve array problems. You practise after dinner, check your answers and change the next session based on your mistakes."
                ),
                comparison("Wish vs Goal", [
                    [
                        "Wish",
                        "A general desire feels motivating but does not tell you what to do or how to measure success.",
                        "I want to become good at programming."
                    ],
                    [
                        "Goal",
                        "A useful goal names a capability, deadline and evidence of success.",
                        "By Friday, I will solve 8 of 10 beginner loop problems without notes."
                    ]
                ]),
                concept(
                    "Goal Hierarchy",
                    "Connect three levels. Purpose explains why the skill matters. A performance goal describes the result you want. A process goal describes the action you repeat.",
                    "Purpose: explain programs confidently. Performance: trace 8 of 10 correctly this week. Process: trace one program after breakfast."
                ),
                concept(
                    "Identity Through Evidence",
                    "Your identity as a learner grows from actions. Saying you are disciplined is less useful than showing that you test your understanding. Keep identity flexible so a missed day does not define you.",
                    "Instead of calling yourself a top student, record three times you checked a solution without looking."
                ),
                concept(
                    "The Habit Loop",
                    "A cue starts the behaviour. A craving is the change you expect, such as progress or relief. The response is what you do. The reward is the immediate result that makes the behaviour worth repeating.",
                    "After dinner (cue), you want to feel prepared (craving), answer three questions (response), then see what improved (reward)."
                ),
                concept(
                    "Design Your Environment",
                    "Make a useful action easy to begin. Prepare materials, remove avoidable distractions and attach a new action to a stable routine. A habit stack uses the pattern: after I do X, I will do Y.",
                    "Leave your practice questions open before dinner. After clearing your plate, begin the first question."
                ),
                concept(
                    "Floor, Target and Ceiling",
                    "The floor is a small minimum for difficult days. The target is your normal session. The ceiling is an optional upper limit when time and energy allow. Avoid letting the minimum become your permanent plan.",
                    "Floor: 5 minutes of recall. Target: 30 minutes of problems. Ceiling: 45 minutes if you have energy."
                ),
                worked(
                    "Plan for a Disrupted Day",
                    "An if–then plan names a likely obstacle and a realistic response. A recovery rule tells you when to resume after a missed session.",
                    "If I return late from a lab, I will recall three definitions for five minutes. I will attempt the full problem at my next planned session."
                ),
                concept(
                    "Debug the System",
                    "When a habit fails, check the cue, action, environment, reward and recovery plan. Track a little useful evidence each week. Change one weak part and test it again. Stop or revise goals that no longer serve your purpose.",
                    "You keep skipping because choosing questions takes too long. Select tomorrow's questions at the end of today's session."
                )
            ],
            takeaways: [
                "Goals need a purpose, deadline and checkable evidence.",
                "A habit connects cue, craving, response and reward.",
                "Prepare a small fallback for disrupted days.",
                "Resume at the next cue after a missed session.",
                "Use feedback to improve the system."
            ],
            questions: [
                quiz("Which is a measurable performance goal?",
                    ["Study more", "Solve 8 of 10 problems by Friday", "Become smart"], 1,
                    "It names a result and deadline."),
                quiz("What is the cue in a habit loop?",
                    ["The starting signal", "The final result", "The desired feeling"], 0,
                    "A cue triggers the behaviour."),
                quiz("What should you do after a missed day?",
                    ["Wait until Monday", "Double every session", "Resume at the next planned cue"], 2,
                    "A recovery rule prevents one missed day becoming a long break.")
            ]
        }
    },
    {
        number: "5.2",
        title: "Why You Never Get Your Best Work Done?",
        notes: {
            coreIdea: "Deep work needs a clear output, protected attention and a realistic work period. Prepare your environment, manage interruptions and leave a clear next step.",
            sections: [
                comparison("Deep Work vs Shallow Work", [
                    [
                        "Deep Work",
                        "Focused work that demands careful thinking and produces a meaningful result.",
                        "Designing and testing a program or solving a difficult maths problem."
                    ],
                    [
                        "Shallow Work",
                        "Routine work that usually needs less concentrated thinking. It can still be necessary.",
                        "Organising files or answering routine messages."
                    ]
                ]),
                concept(
                    "Classify by Cognitive Demand",
                    "The same subject can involve deep or shallow work. Copying code is different from reasoning through a new algorithm. Ask what thinking the task requires and what output it produces.",
                    "Renaming project files is routine. Working out why a calculation is wrong requires focused reasoning."
                ),
                concept(
                    "The Cost of Switching",
                    "Switching tasks takes time. Part of your attention can remain on the previous task, and you may need to reconstruct your thinking when you return. Frequent switching makes complex work harder.",
                    "After checking a message during a maths problem, you need to remember which equation you were solving."
                ),
                concept(
                    "Distraction Can Start Inside You",
                    "A phone notification can interrupt you, but so can boredom, an unclear next step or the urge to check something. Notice the trigger and make the next action clear.",
                    "When you feel like opening a feed, write the thought on paper and return to the problem."
                ),
                concept(
                    "Prepare Before the Timer",
                    "Define the output, collect materials and remove unnecessary distractions. Put the phone away and choose a repeatable starting cue. Preparation reduces decisions during work.",
                    "Write 'finish three loop traces' and open the questions before starting."
                ),
                worked(
                    "Two-Hour Deep Work Protocol",
                    "A sample block has a setup period, two focused periods and an intentional break. Adjust the length to your energy and schedule.",
                    "0–10 min: prepare and begin. 10–60 min: focused work. 60–70 min: break. 70–120 min: finish, check and record the next action."
                ),
                concept(
                    "Recover From Interruptions",
                    "Notice the interruption without blaming yourself. Write where you stopped, handle genuinely urgent needs and return to the last meaningful step. Repeated interruptions suggest a change to the setup.",
                    "Before leaving, write 'next: test the second input'. Use that note to restart."
                ),
                concept(
                    "Close the Session",
                    "Record what you completed, check the output and prepare the next action. A good session is measured by meaningful work and learning, not just time at a desk.",
                    "Save your solved questions and write which mistake you will revisit tomorrow."
                )
            ],
            takeaways: [
                "Deep work requires sustained attention.",
                "Task switching can leave attention on the previous task.",
                "Define an output before starting.",
                "Use intentional breaks and a restart note.",
                "Check results when the block ends."
            ],
            questions: [
                quiz("Which task usually needs deep work?",
                    ["Renaming files", "Solving a new algorithm problem", "Sorting an inbox"], 1,
                    "Solving a new problem requires sustained reasoning."),
                quiz("What is a hidden cost of switching?",
                    ["Reconstructing the previous task", "A guaranteed increase in focus", "Less need for memory"], 0,
                    "You may need to rebuild your mental context."),
                quiz("What helps you restart after interruption?",
                    ["Abandoning the day", "Opening more tabs", "Writing the next action"], 2,
                    "A next-action note helps restore context.")
            ]
        }
    },
    {
        number: "5.3",
        title: "AI as a Learning Partner",
        notes: {
            coreIdea: "AI can explain, generate practice and give feedback. You remain responsible for understanding, checking important claims and demonstrating the skill independently.",
            sections: [
                comparison("Thinking Partner vs Thinking Substitute", [
                    [
                        "Thinking Partner",
                        "Helps you examine a gap, practise and check reasoning while you do the thinking.",
                        "Ask for three practice questions with answers hidden until you attempt them."
                    ],
                    [
                        "Thinking Substitute",
                        "Completes the task before you try, so you may finish without building the skill.",
                        "Copying a full solution without being able to explain it."
                    ]
                ]),
                concept(
                    "Use AI for Explanation",
                    "First identify what you do not understand. Ask for a targeted explanation, analogy or simpler example. Then close the answer and explain the idea in your own words.",
                    "Ask why a loop needs a stopping condition, then explain it using your own example."
                ),
                concept(
                    "Use AI for Practice",
                    "Ask for questions at a suitable difficulty without immediate solutions. Attempt them independently, request feedback and try a fresh question.",
                    "Generate five questions on arrays, answer them first and check each mistake."
                ),
                concept(
                    "Use AI for Feedback",
                    "Share your own attempt and ask which step is unclear or incorrect. Request a hint before a complete answer. Check the feedback against a reliable source.",
                    "Ask which line in your calculation first goes wrong and why."
                ),
                concept(
                    "Use AI for Summaries",
                    "Read or engage with the source first. Ask for a structured summary, then compare it with the source to catch omissions and errors. Recall the main ideas without the summary.",
                    "Compare an AI summary of a lesson with your own notes and add a missing definition."
                ),
                concept(
                    "Fluency and Hallucinations",
                    "An AI response can sound confident and still be wrong. A hallucination is generated information presented as fact without adequate support. Polished wording does not prove accuracy.",
                    "A response gives a convincing quotation. Check the original publication before using it."
                ),
                comparison("Three-Part Reality Check", [
                    [
                        "Fact Check",
                        "Check whether the claims are supported by appropriate evidence.",
                        "Verify a statistic using its original report and date."
                    ],
                    [
                        "Logic Check",
                        "Check whether the conclusion follows from the reasons.",
                        "A high score once does not prove a method always works."
                    ],
                    [
                        "Confidence Check",
                        "Check whether certainty matches the strength of the evidence.",
                        "Replace 'always works' when the evidence only supports 'sometimes helps'."
                    ]
                ]),
                concept(
                    "Claim, Evidence, Wording",
                    "For an important statement, identify the exact claim, its supporting evidence and the certainty of its wording. Use current official sources for changing facts and original publications for quotations.",
                    "If AI names a research paper, find the paper and check whether it supports the claim."
                ),
                worked(
                    "A Learning-Centred Workflow",
                    "Name the skill, attempt it, identify a gap, request targeted help, practise, verify and reconstruct independently. Record the next gap after closing AI.",
                    "For SQL joins, attempt a table example first. Ask for an explanation of unmatched rows, check the course reference and solve a new example without AI."
                )
            ],
            takeaways: [
                "AI output needs verification.",
                "Ask for hints and practice after your first attempt.",
                "Check facts, logic and confidence separately.",
                "Compare summaries with the original source.",
                "Finish with an independent attempt."
            ],
            questions: [
                quiz("What is a strong use of AI for learning?",
                    ["Copying a submission", "Requesting hints after an attempt", "Trusting every answer"], 1,
                    "Hints preserve the learner's own thinking."),
                quiz("What should you check for a quoted statistic?",
                    ["Its original source and method", "Its confident tone", "Its length"], 0,
                    "The original source helps verify the statistic."),
                quiz("What demonstrates independent learning?",
                    ["Reading the AI answer again", "Copying its explanation", "Solving a new question without AI"], 2,
                    "A fresh independent attempt provides evidence of learning.")
            ]
        }
    },
    {
        number: "5.4",
        title: "What Happens After You Fail Matters More?",
        notes: {
            coreIdea: "A disappointing result gives information about an attempt. Separate the result from the story you tell about yourself, manage stress, repair a specific gap and seek support when needed.",
            sections: [
                comparison("Observation vs Interpretation", [
                    [
                        "Observation",
                        "A detail that can be checked against evidence.",
                        "My solution passed 4 of 10 tests."
                    ],
                    [
                        "Interpretation",
                        "The meaning you add to the result. It may go beyond the evidence.",
                        "I will never be good at programming."
                    ]
                ]),
                concept(
                    "Stress and Performance",
                    "Some activation can help with attention on certain tasks. Too much stress can interfere with complex reasoning and working memory. The relationship depends on the task and person. Sleep and recovery remain important.",
                    "A deadline may prompt a simple task, while panic can make a new maths problem harder."
                ),
                concept(
                    "Notice Your Pause Signal",
                    "Identify a situation, body signal, thought and behaviour. A pause gives you space to choose a safe next step. Use fictional examples if you prefer privacy.",
                    "After a low score, you notice tense shoulders and keep avoiding feedback. Pause before opening the report."
                ),
                concept(
                    "Comfortable Coping",
                    "Try a gentle breathing pause, a short break or grounding attention in your surroundings. Avoid forcing breathing exercises. Then name what you can actually check. These classroom strategies are not clinical treatment.",
                    "Take a brief comfortable pause, then read which questions you missed."
                ),
                concept(
                    "Check the Thought",
                    "Name the thought, identify the evidence and choose a more accurate interpretation. An accurate thought can acknowledge disappointment without predicting permanent failure.",
                    "Instead of 'I cannot learn this', say 'I missed three questions on one concept and can review that concept'."
                ),
                concept(
                    "Pause–Check–Restart",
                    "Pause when overwhelmed. Check the result and identify one gap. Restart with a small useful attempt and feedback. If the normal plan is unsuitable, change it or ask for help.",
                    "After a poor quiz, review one missed concept, answer a fresh question and check it."
                ),
                worked(
                    "Recovery vs Repair",
                    "Recovery gives you time and support to return. Repair changes the specific part that caused the error. Both may be needed.",
                    "A program fails on an empty list. Rest if needed, reproduce that case, explain why the first item is missing, add the appropriate check and test again."
                ),
                concept(
                    "Make a Comeback Card",
                    "Write one accurate thought, a small next action, a return cue and a support route. Name what help you need from a teacher, mentor or trusted person. Seek support if distress is persistent or feels unmanageable.",
                    "I missed the empty-input case. Tomorrow after class I will trace it and ask my mentor about the first incorrect step."
                )
            ],
            takeaways: [
                "A result describes an attempt.",
                "Check evidence before accepting a negative interpretation.",
                "Use Pause–Check–Restart.",
                "Repair the first specific gap.",
                "Rest and appropriate support are valid parts of recovery."
            ],
            questions: [
                quiz("Which statement is an observation?",
                    ["I am useless", "I passed 4 of 10 tests", "Everyone is better than me"], 1,
                    "The number of passed tests can be checked."),
                quiz("What is the Check stage for?",
                    ["Identifying evidence and a gap", "Insulting yourself", "Ignoring feedback"], 0,
                    "Checking separates the result from unsupported conclusions."),
                quiz("What makes a restart useful?",
                    ["A punishment", "A small checked action", "Repeating the same plan unchanged"], 1,
                    "A bounded attempt with feedback helps repair the gap.")
            ]
        }
    },
    {
        number: "5.5",
        title: "Where Does Your Time Actually Go?",
        notes: {
            coreIdea: "A sustainable week starts with real commitments and energy limits. Schedule specific learning attempts, spaced reviews and recovery, then adjust using evidence from the week.",
            sections: [
                concept(
                    "Audit Your Actual Week",
                    "Record sleep, meals, travel, classes, responsibilities, learning, leisure and transitions. Look for real available windows. Setup and travel take time too. Protect essential sleep and recovery.",
                    "A 30-minute library gap may contain only 15 useful minutes after walking and preparing."
                ),
                comparison("Task List vs Time Blocking", [
                    [
                        "Task List",
                        "Names work you want to complete without reserving time.",
                        "Revise arrays."
                    ],
                    [
                        "Time Block",
                        "Reserves a realistic window for a specific action and output.",
                        "Tuesday 08:00–08:15: trace two array examples and check them."
                    ]
                ]),
                concept(
                    "Protect Fixed Commitments",
                    "Place classes, travel, meals, sleep and responsibilities first. Then schedule learning around them. Check collisions rather than assuming every empty square is available.",
                    "A study block at home cannot start at 16:30 if your commute ends at 17:00."
                ),
                concept(
                    "Give Deep Work an Output",
                    "For each block choose the output, place, starting cue, distraction boundary, feedback method and fallback. Match the task to the energy you expect.",
                    "After reaching the library, solve two problems, check the first incorrect step and record the next attempt."
                ),
                concept(
                    "Link Reviews Over Time",
                    "Review by retrieving knowledge before checking. Return to the same topic after a gap, mix related questions and target recurring errors. Schedule actual actions instead of writing only 'revision'.",
                    "Monday: learn loops. Tuesday: trace from memory. Friday: mix loops and functions."
                ),
                concept(
                    "Use Stable Anchors",
                    "Attach a small action to an existing routine that occurs reliably. Prepare the materials and check that the routine happens in the right place.",
                    "After putting away breakfast, recall three definitions and check them."
                ),
                concept(
                    "Buffers and Recovery",
                    "A buffer is spare capacity for disruption or a decision about what to move. Avoid filling every minute. A disrupted block can use a smaller fallback or move to a realistic window.",
                    "If Wednesday's lab runs late, use a five-minute recall set and move the full problem to Friday's buffer."
                ),
                worked(
                    "Repair an Overloaded Day",
                    "Check capacity, energy, evidence, continuity and disruption. Move overlapping tasks and reduce unrealistic promises.",
                    "Class 09:00–16:00, travel 16:00–17:00 and dinner 18:00–19:00 leave a small 17:15–17:45 window. Use it for one checked attempt and plan a later review."
                ),
                concept(
                    "Review the Week",
                    "Compare planned work with actual outputs. Ask which blocks happened, what improved, what repeatedly disrupted you and what one adjustment to test next week.",
                    "If setup wasted three sessions, prepare questions the night before and compare start times next week."
                )
            ],
            takeaways: [
                "Plan around actual commitments and energy.",
                "Give each block a checkable output.",
                "Schedule spaced reviews and stable cues.",
                "Leave buffers and protect recovery.",
                "Inspect evidence before changing the schedule."
            ],
            questions: [
                quiz("What should go into the schedule first?",
                    ["Every optional task", "Fixed commitments and recovery", "A perfect study timetable"], 1,
                    "Real commitments determine the capacity available."),
                quiz("What is a useful buffer?",
                    ["Time reserved for disruption", "A compulsory extra task", "Time taken from sleep"], 0,
                    "A buffer provides flexibility when plans change."),
                quiz("Which review is most specific?",
                    ["Study everything", "Revise sometime", "Recall three definitions and check them"], 2,
                    "A specific attempt produces evidence.")
            ]
        }
    },
    {
        number: "5.6",
        title: "Your Next Chapter as a Learner",
        notes: {
            coreIdea: "Your Learning OS brings together goals, habits, strategies, AI rules, time and recovery. Test the connections, review evidence of independent capability and improve one weak link.",
            sections: [
                concept(
                    "Your Learning OS",
                    "A Learning OS is your personal system for learning. Each part should support the next. A goal without practice or a timetable without a clear output leaves a weak connection.",
                    "A goal to explain algorithms connects to daily tracing, checked answers and a weekly review."
                ),
                concept(
                    "Six Parts of the System",
                    "Include a purpose-connected goal with proof; a habit with cue, action, reward and obstacle plan; at least three learning strategies with reasons; an AI rule with verification; two feasible deep-work blocks with reviews and recovery; and a restart or support route.",
                    "For programming, use recall for definitions, mixed problems for method choice and deliberate practice for repeated boundary errors."
                ),
                comparison("Coherent Design vs Hidden Mismatch", [
                    [
                        "Coherent",
                        "The action, evidence, time and goal fit together.",
                        "The goal is independent tracing, and the learner traces without notes."
                    ],
                    [
                        "Mismatch",
                        "A behaviour happens but does not test the intended capability.",
                        "The goal is independent tracing, but the learner only watches videos."
                    ]
                ]),
                concept(
                    "Explain Your Choices",
                    "For each choice, explain why it fits, how you will know it works and what you will change if it fails. A schedule alone does not explain the learning mechanism.",
                    "I chose spaced recall because I forget after two days. I will check my score on a delayed quiz."
                ),
                concept(
                    "Peer Review",
                    "Ask a peer to examine the goal, proof, cue, method, time, verification and recovery. Give constructive observations using evidence. Borrow a useful mechanism and adapt it to your own circumstances.",
                    "A peer notices your study block overlaps travel. Move it and explain the change."
                ),
                concept(
                    "Stress-Test the System",
                    "Imagine the most vulnerable block fails. Identify the affected connection and choose a realistic fallback. Change one variable where possible so you can inspect its effect.",
                    "If a lab finishes late, complete a short retrieval set and move the full problem to a planned buffer."
                ),
                comparison("Three Kinds of Evidence", [
                    [
                        "Behaviour",
                        "Shows whether an action happened.",
                        "You completed four practice sessions."
                    ],
                    [
                        "Capability",
                        "Shows what you can do independently and correctly.",
                        "You solved eight of ten fresh problems without notes."
                    ],
                    [
                        "Sustainability",
                        "Shows whether the routine fits your life over time.",
                        "You followed the plan for two weeks without losing sleep."
                    ]
                ]),
                concept(
                    "Four Checks for Progress",
                    "Accuracy checks correctness against a reliable source. Reasoning checks why the method fits. Independence checks what you can do without notes or AI. Correction checks whether you can find and repair a gap.",
                    "Compare an earlier solution with a fresh one, explain the steps and test the corrected answer."
                ),
                worked(
                    "Evidence Handover",
                    "Describe your earlier performance, current checked evidence, what it supports and what remains uncertain. Set a bounded next test and review date.",
                    "Earlier I solved 3 of 10 questions. Now I solve 7 of 10 without notes. I will try a fresh set next Friday to check whether the improvement lasts."
                ),
                concept(
                    "Take the System Into Semester 2",
                    "Identify an automatic-thinking pattern you want to check, a habit to keep and one test to run. Keep the plan flexible as subjects and responsibilities change. Review the result before making a larger commitment.",
                    "After Tuesday's lab, retrieve three concepts, check them against notes and review the result on Sunday."
                )
            ],
            takeaways: [
                "Connect goals, habits, methods, AI, time and recovery.",
                "Check whether actions actually test the goal.",
                "Separate behaviour, capability and sustainability.",
                "Use accuracy, reasoning, independence and correction.",
                "Carry one tested improvement into the next semester."
            ],
            questions: [
                quiz("What is evidence of capability?",
                    ["A coloured timetable", "Solving a fresh problem independently", "Opening a tutorial"], 1,
                    "Checked independent work demonstrates capability."),
                quiz("What should a stress test examine?",
                    ["What happens when a planned block fails", "How attractive the timetable looks", "How long the notes are"], 0,
                    "A stress test checks whether the system can recover."),
                quiz("What makes a useful next-semester test?",
                    ["A vague promise", "An unlimited workload", "A specific action, check and review date"], 2,
                    "A bounded test produces evidence for adjustment.")
            ]
        }
    }
];

const revision = {
    moduleId: 5,
    title: "The Learning Blueprint",
    coreIdea: "Build a sustainable personal learning system. Connect meaningful goals with repeatable habits, focused work, verified AI assistance, recovery and realistic weekly planning. Use evidence to improve the system.",
    concepts: [
        {
            title: "Learning System",
            meaning: "Direction, repeatable behaviour, feedback and adjustment work together.",
            example: "Set a goal, practise after dinner, check answers and adjust weekly."
        },
        {
            title: "Goal Hierarchy",
            meaning: "Purpose explains why, performance defines the result and process defines the repeated action.",
            example: "Learn problem solving for placements, solve 8 of 10 problems by Friday and practise daily."
        },
        {
            title: "Habit Loop",
            meaning: "Cue, craving, response and reward help explain repeated behaviour.",
            example: "After breakfast, seek preparation, recall three ideas and check progress."
        },
        {
            title: "Floor, Target, Ceiling",
            meaning: "Define a minimum, normal session and optional upper limit.",
            example: "Five, thirty and forty-five minutes of study."
        },
        {
            title: "Deep Work",
            meaning: "Focused work with a clear meaningful output.",
            example: "Complete and check three new problems with distractions removed."
        },
        {
            title: "Attention Residue",
            meaning: "Part of your attention can remain on a previous task after switching.",
            example: "After reading messages, you need to reconstruct your maths reasoning."
        },
        {
            title: "AI Learning Partner",
            meaning: "Use AI for targeted explanation, practice and feedback while retaining independent thinking.",
            example: "Attempt a question, request a hint, check the source and retry."
        },
        {
            title: "AI Reality Check",
            meaning: "Inspect facts, reasoning and confidence separately.",
            example: "Verify a statistic using its original report."
        },
        {
            title: "Pause–Check–Restart",
            meaning: "Pause safely, check evidence and restart with one manageable action.",
            example: "After a low score, review one missed concept and try a fresh question."
        },
        {
            title: "Time Blocking",
            meaning: "Reserve realistic windows for specific learning outputs.",
            example: "Reserve Tuesday 08:00–08:15 for checked recall."
        },
        {
            title: "Spacing and Interleaving",
            meaning: "Return to material across time and mix related problem types to practise choosing methods.",
            example: "Review loops tomorrow and mix loops with functions on Friday."
        },
        {
            title: "Deliberate Practice",
            meaning: "Target a specific weakness with focused attempts and timely feedback.",
            example: "Practise loop boundaries after repeated off-by-one mistakes."
        },
        {
            title: "Learning OS",
            meaning: "A connected system of goals, habits, strategies, AI rules, time and recovery.",
            example: "Plan two feasible work blocks and a fallback for disruption."
        },
        {
            title: "Evidence of Improvement",
            meaning: "Inspect accuracy, reasoning, independence and correction.",
            example: "Solve a new problem without notes and explain the corrected step."
        }
    ],
    goldenPoints: [
        "A goal needs observable evidence.",
        "Stable cues make habits easier to repeat.",
        "Plan a fallback and a restart rule.",
        "Deep work needs a clear output and protected attention.",
        "Switching tasks can reduce focus.",
        "AI explanations need independent verification.",
        "Separate results from unsupported self-judgments.",
        "Repair a specific gap after a setback.",
        "Protect sleep, travel time and recovery.",
        "Schedule retrieval and spaced reviews.",
        "Completed sessions show behaviour; checked work shows capability.",
        "Test one change and review the evidence."
    ]
};

const moduleRecord = db.prepare(`
    SELECT id FROM modules
    WHERE subject_id = ? AND module_number = ?
`).get(1, 5);

if (!moduleRecord) {
    throw new Error("Module 5 was not found for subject 1.");
}

revision.moduleId = moduleRecord.id;

const findLesson = db.prepare(`
    SELECT id FROM lessons
    WHERE module_id = ? AND lesson_number = ?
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

const lessonFile = "lesson-data.json";
const revisionFile = "module-revisions.json";

const lessonData = JSON.parse(fs.readFileSync(lessonFile, "utf8"));
const revisionData = JSON.parse(fs.readFileSync(revisionFile, "utf8"));

function upsert(array, key, value) {
    const index = array.findIndex(item => item[key] === value[key]);
    if (index === -1) array.push(value);
    else array[index] = value;
}

const stamp = Date.now();

fs.copyFileSync(lessonFile, `${lessonFile}.backup-${stamp}`);
fs.copyFileSync(revisionFile, `${revisionFile}.backup-${stamp}`);

db.exec("BEGIN");

try {
    for (const lesson of lessons) {
        const existing = findLesson.get(moduleRecord.id, lesson.number);
        let id;

        if (existing) {
            id = Number(existing.id);
            updateLesson.run(
                lesson.title,
                JSON.stringify(lesson.notes),
                id
            );
        } else {
            const result = insertLesson.run(
                moduleRecord.id,
                lesson.number,
                lesson.title,
                JSON.stringify(lesson.notes)
            );
            id = Number(result.lastInsertRowid);
        }

        upsert(lessonData, "lessonId", {
            lessonId: id,
            notes: lesson.notes
        });
    }

    saveRevision.run(moduleRecord.id, JSON.stringify(revision));
    upsert(revisionData, "moduleId", revision);

    db.exec("COMMIT");
} catch (error) {
    db.exec("ROLLBACK");
    db.close();
    throw error;
}

try {
    fs.writeFileSync(lessonFile, JSON.stringify(lessonData, null, 2));
    fs.writeFileSync(revisionFile, JSON.stringify(revisionData, null, 2));

    for (const lesson of lessons) {
        console.log(`${lesson.number} saved!`);
    }

    console.log("Module 5 revision saved!");
} finally {
    db.close();
}