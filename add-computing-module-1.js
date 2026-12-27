const db = require("./database");
const fs = require("node:fs");

const concept = (title, explanation, example) => ({
    type: "concept", title, explanation, example
});

const compare = (title, cards) => ({
    type: "comparison",
    title,
    cards: cards.map(([title, explanation, example]) => ({
        title, explanation, example
    }))
});

const quiz = (question, options, correct, explanation) => ({
    question, options, correct, explanation
});

const lessons = [
    {
        number: "1.1",
        title: "Computing Systems & Development Tools | Course Orientation",
        notes: {
            coreIdea: "A development environment combines an operating system, editor, terminal and other tools that help you write and run programs.",
            sections: [
                concept("Operating System",
                    "An operating system manages hardware resources and provides services for applications.",
                    "macOS manages memory and lets you run your editor and browser together."),
                concept("Development Tools",
                    "An editor helps you write code. A runtime executes code. A terminal lets you interact with a shell using commands.",
                    "Write JavaScript in VS Code and run a file using node app.js."),
                compare("Source Code vs Running Program", [
                    ["Source code", "Instructions stored in a file.", "A file named app.js."],
                    ["Running program", "An executing instance of instructions.", "Node running app.js."]
                ])
            ],
            takeaways: [
                "The operating system manages resources.",
                "Editors and runtimes have different jobs.",
                "The terminal supports repeatable workflows."
            ],
            questions: [
                quiz("What executes JavaScript outside a browser?",
                    ["Node.js", "A text editor alone", "A folder"], 0,
                    "Node.js is a JavaScript runtime."),
                quiz("What does an operating system manage?",
                    ["Only text", "Hardware and application resources", "Only websites"], 1,
                    "The OS manages resources such as memory and devices.")
            ]
        }
    },
    {
        number: "1.2",
        title: "GUI vs TUI: Why Developers Live in the Terminal",
        notes: {
            coreIdea: "Graphical and text interfaces support different ways of working. Terminal tools are useful for repeatable tasks.",
            sections: [
                compare("GUI vs TUI", [
                    ["GUI", "Uses windows, buttons and menus.", "A graphical file manager."],
                    ["TUI", "Displays an interactive interface using text characters.", "A terminal-based file browser."]
                ]),
                concept("Shell and Terminal",
                    "The terminal displays input and output. The shell interprets commands. A command-line interface can run a command without a full-screen text interface.",
                    "Typing pwd asks the shell to show the current directory."),
                concept("Repeatable Work",
                    "Commands can be saved and repeated. Graphical tools are also useful for visual exploration.",
                    "Repeat a build command after editing a project.")
            ],
            takeaways: [
                "GUI uses graphical controls.",
                "TUI uses text-based interactive screens.",
                "A shell interprets commands."
            ],
            questions: [
                quiz("What interprets shell commands?",
                    ["Terminal window alone", "Shell", "Text file"], 1,
                    "The shell interprets the command."),
                quiz("Which is a TUI?",
                    ["Interactive text menu", "Desktop icon", "Printed page"], 0,
                    "A TUI presents an interactive text interface.")
            ]
        }
    },
    {
        number: "1.3",
        title: "Setting Up Your Linux Workstation (Ubuntu / WSL / Git Bash)",
        notes: {
            coreIdea: "Different operating systems offer different ways to use a shell. Learn which environment you are using before following commands.",
            sections: [
                compare("Development Environments", [
                    ["Ubuntu", "A Linux distribution that can run directly or in a virtual machine.", "Ubuntu on a laptop."],
                    ["WSL", "Windows Subsystem for Linux provides a Linux environment on Windows.", "An Ubuntu shell inside Windows."],
                    ["Git Bash", "A Windows shell environment with many Unix-style tools.", "A Bash prompt on Windows."],
                    ["macOS", "A Unix-based desktop system with a terminal and shells.", "Terminal using zsh on a Mac."]
                ]),
                concept("Check Your Environment",
                    "Identify your operating system and shell. Commands and options can differ between environments.",
                    "On macOS or Linux, uname -s shows the kernel name. echo $SHELL usually shows your configured login shell."),
                concept("Practice Folder",
                    "Keep practice files in a dedicated folder. Check your current directory before working with files.",
                    "Create a folder called terminal-practice in your home directory.")
            ],
            takeaways: [
                "WSL is available on Windows.",
                "macOS already includes a terminal.",
                "Check platform differences before following examples."
            ],
            questions: [
                quiz("What is WSL?",
                    ["A text editor", "A Linux environment on Windows", "A browser"], 1,
                    "WSL provides Linux environments on Windows."),
                quiz("Which command can show a Unix kernel name?",
                    ["uname -s", "pwd", "mkdir"], 0,
                    "uname reports system information.")
            ]
        }
    },
    {
        number: "1.4",
        title: "Navigating the Filesystem Hierarchy (pwd, ls, cd, tree)",
        notes: {
            coreIdea: "Directories organise files in a hierarchy. Paths describe where a file or directory is located.",
            sections: [
                concept("Paths",
                    "An absolute path starts at the filesystem root. A relative path starts from your current directory.",
                    "/Users/student/notes is absolute on a Mac. notes is relative."),
                compare("Navigation Commands", [
                    ["pwd", "Print the current working directory.", "pwd"],
                    ["ls", "List entries in a directory.", "ls"],
                    ["cd", "Change the current directory.", "cd notes"],
                    ["tree", "Display a directory tree when installed.", "tree notes"]
                ]),
                concept("Special Paths",
                    "A single dot means the current directory. Two dots mean the parent directory. A tilde commonly expands to your home directory.",
                    "cd .. moves to the parent directory."),
                concept("Spaces in Names",
                    "Quote a path containing spaces so the shell treats it as one argument.",
                    'cd "Study Notes"')
            ],
            takeaways: [
                "pwd shows your location.",
                "ls lists directory entries.",
                "cd changes your working directory.",
                "Absolute and relative paths start from different places."
            ],
            questions: [
                quiz("Which command prints your current directory?",
                    ["ls", "pwd", "cd"], 1, "pwd prints the working directory."),
                quiz("What does cd .. do?",
                    ["Moves to parent directory", "Lists files", "Creates a file"], 0,
                    "Two dots refer to the parent.")
            ]
        }
    },
    {
        number: "1.5",
        title: "Creating & Managing Files (mkdir, touch, cp, mv, rm)",
        notes: {
            coreIdea: "File-management commands create, copy and move files. Always check paths before changing or removing anything.",
            sections: [
                compare("Common File Commands", [
                    ["mkdir", "Creates a directory.", "mkdir practice"],
                    ["touch", "Creates an empty file if absent, or updates timestamps.", "touch notes.txt"],
                    ["cp", "Copies a file.", "cp notes.txt notes-copy.txt"],
                    ["mv", "Moves or renames a file.", "mv notes-copy.txt revision.txt"],
                    ["rm", "Removes a file.", "rm revision.txt"]
                ]),
                concept("Directories and Files",
                    "A directory contains entries such as files and other directories. Copying a directory usually needs a recursive option.",
                    "Use mkdir lessons to create a directory for lesson files."),
                concept("Avoid Accidental Loss",
                    "Some file commands overwrite or delete existing data. Check names and make a backup of important files first. Removed files may not go to the Trash.",
                    "Practise with disposable files inside your practice folder.")
            ],
            takeaways: [
                "mkdir creates directories.",
                "cp copies while mv moves or renames.",
                "Check paths before using rm."
            ],
            questions: [
                quiz("Which command renames a file?",
                    ["mv", "pwd", "wc"], 0, "mv can rename or move a file."),
                quiz("What should you check before removing a file?",
                    ["Only the filename colour", "The intended path and backup", "The screen size"], 1,
                    "Removal may be permanent.")
            ]
        }
    },
    {
        number: "1.6",
        title: "Inspecting Files (cat, less, head, tail, wc)",
        notes: {
            coreIdea: "Choose a file-viewing command based on whether you need the whole file, a portion or a count.",
            sections: [
                compare("Viewing Tools", [
                    ["cat", "Prints file contents.", "cat notes.txt"],
                    ["less", "Views text one screen at a time.", "less notes.txt"],
                    ["head", "Shows the beginning of a file.", "head -n 5 notes.txt"],
                    ["tail", "Shows the end of a file.", "tail -n 5 notes.txt"],
                    ["wc", "Counts lines, words or bytes.", "wc -l notes.txt"]
                ]),
                concept("Using a Pager",
                    "A pager lets you read a long file without printing everything at once. In less, use the arrow keys to scroll and q to quit.",
                    "Open a long study document with less notes.txt."),
                concept("Choose the Right View",
                    "Use head or tail for a quick sample. Use less for a long document. Use wc when you need a count.",
                    "wc -l counts newline characters in a file.")
            ],
            takeaways: [
                "head shows the start and tail shows the end.",
                "less is useful for long text.",
                "wc -l counts newline characters."
            ],
            questions: [
                quiz("Which command shows the last five lines?",
                    ["head -n 5 notes.txt", "tail -n 5 notes.txt", "pwd"], 1,
                    "tail displays the end of a file."),
                quiz("How do you quit less?",
                    ["q", "x", "z"], 0, "Press q to quit.")
            ]
        }
    },
    {
        number: "1.7",
        title: "Permissions & Processes",
        notes: {
            coreIdea: "A process is a running program. Operating systems track processes and allocate resources to them.",
            sections: [
                concept("Program vs Process",
                    "A program is stored instructions. A process is an executing instance with its own process ID and resources.",
                    "Opening two editor windows may involve multiple processes."),
                compare("Process Views", [
                    ["ps", "Shows a snapshot of selected processes.", "ps"],
                    ["top", "Shows a continuously updated view of processes and resource use.", "top"]
                ]),
                concept("Resource Use",
                    "Processes use CPU time and memory. A busy process may need more resources while doing work.",
                    "A program calculating a large result may use more CPU."),
                concept("Process Lifecycle",
                    "A process starts, runs, may wait for input and eventually ends. A terminal command often returns to the prompt when its foreground process finishes.",
                    "A script prints a result and then returns to the shell.")
            ],
            takeaways: [
                "A process is a running instance of a program.",
                "A PID identifies a process.",
                "ps provides a snapshot and top updates continuously."
            ],
            questions: [
                quiz("What is a process?",
                    ["A running program instance", "A directory", "A filename"], 0,
                    "A process is an executing instance."),
                quiz("Which tool updates the process display?",
                    ["touch", "top", "cat"], 1,
                    "top refreshes its display.")
            ]
        }
    },
    {
        number: "1.8",
        title: "Searching & Filtering: grep, find & Wildcards",
        notes: {
            coreIdea: "Search file contents with grep, locate files with find and use shell wildcards to match filenames.",
            sections: [
                concept("grep",
                    "grep selects lines that match a pattern.",
                    'grep "apple" fruit.txt prints lines containing apple.'),
                concept("find",
                    "find walks through directory trees and selects entries matching conditions.",
                    'find . -name "*.txt" finds names ending in .txt under the current directory.'),
                concept("Shell Wildcards",
                    "An asterisk commonly matches zero or more characters. A question mark commonly matches one character. The shell expands unquoted patterns.",
                    "ls *.txt lists matching text filenames in the current directory."),
                concept("Case and Matching",
                    "grep is normally case-sensitive. The -i option ignores case. The -n option shows line numbers.",
                    'grep -in "lesson" notes.txt shows matching line numbers.'),
                compare("Content vs Filename", [
                    ["grep", "Find matching text inside a file.", 'grep "chapter" notes.txt'],
                    ["find", "Find matching filesystem entries.", 'find . -name "notes.txt"']
                ])
            ],
            takeaways: [
                "grep matches lines of text.",
                "find searches directory trees.",
                "Quote find patterns to prevent early shell expansion."
            ],
            questions: [
                quiz("Which tool searches file contents?",
                    ["grep", "mkdir", "pwd"], 0, "grep selects matching lines."),
                quiz("Why quote a find pattern?",
                    ["To prevent shell expansion", "To delete files", "To change directory"], 0,
                    "Quoting lets find receive the pattern.")
            ]
        }
    },
    {
        number: "1.9",
        title: "Pipes, Redirection & Command Chaining",
        notes: {
            coreIdea: "Shell operators connect commands and control where their input and output go.",
            sections: [
                concept("Standard Streams",
                    "Programs commonly use standard input, standard output and standard error.",
                    "A command can print normal results to standard output and errors to standard error."),
                concept("Pipes",
                    "A pipe sends the standard output of one command into the standard input of another.",
                    'cat notes.txt | grep "memory" selects matching lines.'),
                compare("Output Redirection", [
                    [">", "Writes output to a file, replacing existing contents.", "echo Hello > demo.txt"],
                    [">>", "Appends output to a file.", "echo Again >> demo.txt"],
                    ["<", "Reads input from a file.", "wc -l < demo.txt"]
                ]),
                concept("Command Chaining",
                    "A semicolon runs commands in sequence. Two ampersands run the next command only if the previous one succeeds.",
                    "mkdir practice && cd practice changes directory if creation succeeds.")
            ],
            takeaways: [
                "A pipe connects output to input.",
                "> replaces file contents and >> appends.",
                "&& runs the next command after success."
            ],
            questions: [
                quiz("Which operator appends output?",
                    [">", ">>", "|"], 1, ">> appends to a file."),
                quiz("What does a pipe connect?",
                    ["Output to input", "Two filenames only", "A folder to a screen"], 0,
                    "A pipe connects streams.")
            ]
        }
    },
    {
        number: "1.10",
        title: "Terminal Productivity & Shell Customisation",
        notes: {
            coreIdea: "A productive shell workflow uses shortcuts, history and small reusable commands to reduce repeated work.",
            sections: [
                concept("Command History",
                    "Shells often keep a history of commands. Use the up arrow to recall a previous command and review it before running.",
                    "Recall a long command that printed your practice notes."),
                concept("Tab Completion",
                    "Tab completion helps finish filenames and commands when supported by your shell.",
                    "Type part of a filename and press Tab."),
                concept("Aliases",
                    "An alias gives a shorter name to a command. Availability and configuration depend on your shell.",
                    "alias ll='ls -l' creates a shortcut in the current shell."),
                concept("Shell Configuration",
                    "Shell startup files can contain personal settings. Common files include .zshrc for interactive zsh and .bashrc for interactive Bash.",
                    "Keep a useful personal alias in the appropriate startup file after reviewing it."),
                concept("Reusable Workflows",
                    "For repeated tasks, write down the steps and check each command. Start with a small practice folder.",
                    "Create a folder, add a notes file and inspect it with head.")
            ],
            takeaways: [
                "History recalls previous commands.",
                "Tab completion reduces typing.",
                "Aliases provide short command names.",
                "Review commands before running them."
            ],
            questions: [
                quiz("What does an alias provide?",
                    ["A shorter command name", "A new operating system", "A file backup"], 0,
                    "An alias expands to a defined command."),
                quiz("What can Tab completion help with?",
                    ["Finishing filenames", "Changing CPU speed", "Deleting history"], 0,
                    "Completion helps finish matching names.")
            ]
        }
    }
];

const revision = {
    moduleId: 0,
    title: "Linux Environment & Terminal Fundamentals",
    coreIdea: "Understand operating systems, shell interfaces, paths, files, processes and streams. Practise small repeatable terminal workflows in a dedicated folder.",
    concepts: [
        {
            title: "Operating System",
            meaning: "Manages hardware and provides services to programs.",
            example: "macOS runs an editor and browser."
        },
        {
            title: "Shell",
            meaning: "Interprets commands entered through a terminal.",
            example: "zsh runs pwd."
        },
        {
            title: "GUI and TUI",
            meaning: "Graphical and text-based interfaces support different workflows.",
            example: "A file manager and an interactive text browser."
        },
        {
            title: "Absolute Path",
            meaning: "A path starting at the filesystem root.",
            example: "/Users/student/notes.txt"
        },
        {
            title: "Relative Path",
            meaning: "A path interpreted from the current directory.",
            example: "lessons/notes.txt"
        },
        {
            title: "Navigation",
            meaning: "pwd shows location, ls lists entries and cd changes directory.",
            example: "cd lessons"
        },
        {
            title: "File Management",
            meaning: "mkdir creates directories, touch creates or updates a file, cp copies, mv moves and rm removes.",
            example: "cp notes.txt notes-copy.txt"
        },
        {
            title: "File Inspection",
            meaning: "cat, less, head, tail and wc provide different views or counts.",
            example: "head -n 5 notes.txt"
        },
        {
            title: "Process",
            meaning: "An executing instance of a program.",
            example: "A running Node.js program."
        },
        {
            title: "Search",
            meaning: "grep matches text lines and find locates filesystem entries.",
            example: 'find . -name "*.txt"'
        },
        {
            title: "Pipe",
            meaning: "Connects standard output to another command's standard input.",
            example: 'cat notes.txt | grep "memory"'
        },
        {
            title: "Redirection",
            meaning: "> writes output to a file and >> appends.",
            example: "echo Hello >> notes.txt"
        },
        {
            title: "Shell Productivity",
            meaning: "History, completion and aliases reduce repeated typing.",
            example: "alias ll='ls -l'"
        }
    ],
    goldenPoints: [
        "The terminal and shell have different jobs.",
        "Check pwd before changing files.",
        "Absolute paths start at the root.",
        "Copying and moving have different effects.",
        "Check important files before removal.",
        "Use less for long text files.",
        "grep searches text and find searches entries.",
        "Pipes connect streams.",
        "Redirection can overwrite files.",
        "Review recalled commands before running them."
    ]
};

const subjectId = 2;

const subject = db.prepare(
    "SELECT id FROM subjects WHERE id = ?"
).get(subjectId);

if (!subject) {
    db.close();
    throw new Error("Subject 2 does not exist. Check your subjects table.");
}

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
    let moduleRecord = db.prepare(`
        SELECT id FROM modules
        WHERE subject_id = ? AND module_number = ?
    `).get(subjectId, 1);

    if (!moduleRecord) {
        const result = db.prepare(`
            INSERT INTO modules (subject_id, module_number, title)
            VALUES (?, ?, ?)
        `).run(subjectId, 1, revision.title);

        moduleRecord = { id: Number(result.lastInsertRowid) };
    }

    revision.moduleId = Number(moduleRecord.id);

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

    for (const lesson of lessons) {
        const existing = findLesson.get(moduleRecord.id, lesson.number);
        const summary = JSON.stringify(lesson.notes);
        let id;

        if (existing) {
            id = Number(existing.id);
            updateLesson.run(lesson.title, summary, id);
        } else {
            const result = insertLesson.run(
                moduleRecord.id, lesson.number, lesson.title, summary
            );
            id = Number(result.lastInsertRowid);
        }

        upsert(lessonData, "lessonId", {
            lessonId: id,
            notes: lesson.notes
        });
    }

    db.prepare(`
        INSERT INTO module_notes (module_id, content)
        VALUES (?, ?)
        ON CONFLICT(module_id)
        DO UPDATE SET content = excluded.content
    `).run(moduleRecord.id, JSON.stringify(revision));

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

    console.log("All 10 lessons saved!");
    console.log("Computing Module 1 revision saved!");
} finally {
    db.close();
}