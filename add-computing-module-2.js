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

const worked = (title, explanation, example) => ({
    type: "worked-example", title, explanation, example
});

const quiz = (question, options, correct, explanation) => ({
    question, options, correct, explanation
});

const lessons = [
    {
        number: "2.1",
        title: "Installing & Configuring VS Code on Linux",
        notes: {
            coreIdea: "VS Code is a code editor that brings files, editing, terminals and development tools into one workspace. Learning its main areas and shortcuts makes everyday programming easier.",
            sections: [
                concept("What Is VS Code?",
                    "Visual Studio Code is an editor used to write and organise code. It understands many programming languages through built-in features and extensions. You can edit files, search a project and run commands from its interface.",
                    "Open a folder containing app.js and README.md. Both appear in the Explorer, and you can edit them in separate tabs."),

                concept("Installing and Checking VS Code",
                    "On Linux, installation options depend on the distribution. Use the official VS Code installation instructions for your distribution. After installation, open the application and check that it launches. The code command may also be available in your terminal.",
                    "Run code --version to check the command. Run code . inside a project directory to open that directory."),

                concept("Open a Folder as a Workspace",
                    "A workspace gives the editor context about your project. Opening the entire project folder lets VS Code find related files, search across the project and apply workspace settings.",
                    "Use File → Open Folder and choose Project-Atlas. The Explorer can now show frontend, backend and docs together."),

                compare("The Three Main Interface Areas", [
                    ["Activity Bar and Sidebar",
                     "The left side provides access to Explorer, Search, Source Control and Extensions.",
                     "Select Explorer to browse project files."],
                    ["Editor",
                     "The central area displays file contents and lets you edit code.",
                     "Open app.js and edit a function."],
                    ["Panel",
                     "The lower panel can display the terminal, problems and output.",
                     "Run a program in the integrated terminal and read its result."]
                ]),

                concept("Command Palette",
                    "The Command Palette lets you search for editor actions by name. It is useful when you know what you want to do but do not know which menu contains the action.",
                    "Press Ctrl+Shift+P on Linux or Windows, or Cmd+Shift+P on macOS. Search for Format Document."),

                concept("Useful Shortcuts",
                    "Shortcuts reduce repetitive mouse movement. Learn a few frequently used ones first. On Linux and Windows, Ctrl+P opens file search and Ctrl+` toggles the terminal. On macOS, use Cmd+P for file search and the terminal shortcut shown in the menu.",
                    "Press Ctrl+P, type app.js and select the file instead of expanding many folders."),

                concept("Settings and Sync",
                    "User settings apply to your editor across projects. Settings Sync can synchronise supported preferences between machines when enabled. Review which settings you want to share.",
                    "Keep your preferred font size and theme consistent on your laptop and desktop.")
            ],
            takeaways: [
                "Open the project folder to give VS Code context.",
                "Explorer shows files and the editor changes their contents.",
                "The panel provides terminal and output views.",
                "The Command Palette finds actions by name.",
                "Shortcuts can make repeated work faster."
            ],
            questions: [
                quiz("Why open a whole project folder?",
                    ["To give the editor project context", "To delete unused files", "To replace the operating system"], 0,
                    "A workspace helps the editor understand and search the project."),
                quiz("Which feature helps you find an editor command?",
                    ["Explorer only", "Command Palette", "A file extension"], 1,
                    "The Command Palette searches available actions."),
                quiz("Where can you read terminal output inside VS Code?",
                    ["Only in the title bar", "In the icon theme", "In the terminal panel"], 2,
                    "The integrated terminal runs in the panel.")
            ]
        }
    },
    {
        number: "2.2",
        title: "The Integrated Terminal & Editor Workflow",
        notes: {
            coreIdea: "The integrated terminal lets you write code, run it, inspect output and make changes inside one editor window. This creates a repeatable edit–run–check–fix cycle.",
            sections: [
                concept("The Developer Workflow",
                    "Developers often repeat four steps. Edit the code, run the program, inspect the output and fix any mistakes. A short feedback cycle helps you notice changes quickly.",
                    "Change a function in app.js, run node app.js, read the output and correct the calculation if it is wrong."),

                concept("Integrated Terminal",
                    "The integrated terminal is a terminal inside VS Code. It runs a shell just like an external terminal. Commands execute in the terminal's current directory, which may differ from the folder containing your open file.",
                    "Open the terminal and run pwd. If needed, move into the project folder before running the project."),

                compare("Editor vs Terminal", [
                    ["Editor",
                     "Used to write and modify source files.",
                     "Edit the calculation in app.js."],
                    ["Terminal",
                     "Used to run commands and inspect their output.",
                     "Run node app.js after saving the file."]
                ]),

                concept("Saving Before Running",
                    "The runtime normally reads the saved file on disk. If you edit a file and run it without saving, you may see the old result. Save manually or configure Auto Save.",
                    "Change a printed message from Hello to Welcome. Save the file, then run it again."),

                concept("Multiple Terminals",
                    "You can open separate terminal sessions for different tasks. Each session can have its own current directory and running program. Split terminals show sessions side by side.",
                    "Keep a development server in one terminal and run a separate test command in another."),

                concept("Terminal Profiles",
                    "A profile selects the shell used by a terminal session. Common shells include Bash, zsh and PowerShell. Shell syntax can differ, so check which shell you are using.",
                    "A command written for Bash may need different syntax in PowerShell."),

                concept("Split Editors",
                    "Split editor views show two files at once. This is useful when comparing documentation with code or following data between files.",
                    "Place README.md on one side and app.js on the other while checking how to run the app."),

                worked("A Complete Edit–Run Cycle",
                    "Start with a small expected result. Run the saved program and compare actual output with that expectation. Change one thing and run it again.",
                    "A program should print 12 but prints 10. Inspect the calculation, correct the input, save and rerun. Check that it now prints 12.")
            ],
            takeaways: [
                "Save changes before running a file.",
                "Check the terminal's current directory.",
                "Different terminal sessions can run different tasks.",
                "Split editors help compare related files.",
                "Use output to guide the next edit."
            ],
            questions: [
                quiz("Why might a program show old output?",
                    ["The file was not saved", "The editor has two tabs", "The font is small"], 0,
                    "The runtime may have read the previous saved version."),
                quiz("What does pwd show?",
                    ["The editor theme", "The current directory", "The file contents"], 1,
                    "pwd reports the shell's working directory."),
                quiz("What is useful about two terminals?",
                    ["They automatically fix code", "They replace the editor", "They can run separate tasks"], 2,
                    "Separate sessions can keep tasks independent.")
            ]
        }
    },
    {
        number: "2.3",
        title: "Essential Extensions for Editing, Debugging & AI Assistance",
        notes: {
            coreIdea: "Extensions add features to VS Code. Choose tools that solve a real editing problem, understand their purpose and check their suggestions yourself.",
            sections: [
                concept("What Is an Extension?",
                    "An extension adds functionality to the editor. Some provide language support, some format code and others improve navigation or show task comments. Install only the tools you actually need.",
                    "A formatter can automatically arrange indentation when you save a JavaScript file."),

                compare("Common Extension Roles", [
                    ["Formatter",
                     "Makes code layout consistent through spacing, indentation and line breaks.",
                     "Prettier formats a JavaScript document."],
                    ["Inline Diagnostics",
                     "Displays reported problems near the relevant line.",
                     "Error Lens makes an existing diagnostic easier to notice."],
                    ["Task Tracking",
                     "Collects TODO comments into a list.",
                     "Todo Tree shows unfinished tasks across a project."]
                ]),

                concept("Formatting vs Correctness",
                    "Formatting changes the appearance of code. It does not prove that the program works. A neatly formatted calculation can still produce the wrong answer.",
                    "A formatter indents an if statement, but you still need to check whether its condition is correct."),

                concept("Diagnostics",
                    "A diagnostic is a message about a possible problem. Editors and language tools may report syntax or type issues. Read the message, inspect the relevant line and check the result after changing it.",
                    "A missing closing bracket may cause a syntax diagnostic near the next line."),

                concept("Themes and Icons",
                    "Themes change colours and visual appearance. Icon packs change file and folder icons. Choose a readable combination that helps you distinguish code elements without distracting you.",
                    "A dark theme with clear comments and a file icon pack can make a large workspace easier to scan."),

                concept("AI Assistance for Learning",
                    "An AI assistant can explain code, suggest examples or generate practice questions. Attempt the task first, ask about a specific gap and verify the explanation. Suggestions can be incorrect.",
                    "Ask why a loop stops one iteration early, then trace the loop yourself to check the explanation."),

                concept("Avoid Extension Overload",
                    "Several extensions may provide overlapping features. Too many can make the editor harder to understand or slower. Start with a small set and add tools when you have a clear need.",
                    "Choose one default formatter rather than enabling multiple formatters for the same language."),

                worked("Build a Personal Setup",
                    "Choose a readable theme, one formatter and any diagnostic or task tools that help your work. Explain what each tool does and test it on a small project.",
                    "Format a file, inspect a reported problem and review one TODO. Keep the tools that make those tasks clearer.")
            ],
            takeaways: [
                "Extensions add specific editor features.",
                "Formatting improves layout.",
                "Diagnostics help locate possible problems.",
                "AI suggestions require independent checking.",
                "A small useful toolset is easier to manage."
            ],
            questions: [
                quiz("What does a formatter mainly change?",
                    ["Code layout", "The operating system", "The computer's memory"], 0,
                    "Formatters standardise code presentation."),
                quiz("Does well-formatted code guarantee correct output?",
                    ["Yes", "No", "Only on Linux"], 1,
                    "Correctness requires reasoning and testing."),
                quiz("What is a useful AI learning workflow?",
                    ["Copy without checking", "Avoid attempting the task", "Attempt, ask for help and verify"], 2,
                    "The learner remains responsible for understanding.")
            ]
        }
    },
    {
        number: "2.4",
        title: "Language Servers & IntelliSense",
        notes: {
            coreIdea: "Language-aware tools help VS Code understand code structure. IntelliSense can suggest completions, show information and help you navigate definitions and references.",
            sections: [
                concept("What Is a Language Server?",
                    "A language server provides information about code to an editor. Depending on the language, it can analyse symbols, types and project structure. The editor asks it questions and displays the results.",
                    "When you select a function call, the editor can show where the function is defined."),

                concept("IntelliSense",
                    "IntelliSense is the editor experience that provides suggestions and contextual information. The available suggestions depend on the language support and what is known about the value.",
                    "An array may suggest map and filter. A string may suggest methods such as toUpperCase."),

                concept("Types Guide Suggestions",
                    "A type describes the kind of value a variable holds. Better type information helps language tools offer relevant completions. Dynamic languages may provide less precise information in some cases.",
                    'For const name = "Asha", a tool may suggest string methods after name.'),

                compare("Navigate a Codebase", [
                    ["Go to Definition",
                     "Moves to the place where a symbol is defined.",
                     "Use F12 on a function name."],
                    ["Peek Definition",
                     "Shows the definition in an inline view.",
                     "Use Alt+F12 on many setups."],
                    ["Find References",
                     "Lists places where a symbol is used.",
                     "Use Shift+F12 on a function name."],
                    ["Rename Symbol",
                     "Renames a symbol with language-aware support.",
                     "Use F2 on a variable."]
                ]),

                concept("Rename Symbol vs Text Replacement",
                    "Text replacement changes matching text. A language-aware rename aims to change occurrences of the same symbol. Review the proposed changes because language tools may not understand every dynamic use.",
                    "Rename a local variable total to subtotal. A symbol rename can distinguish it from unrelated words containing total."),

                concept("Workspace Settings",
                    "User settings affect your own editor. Workspace settings apply to a particular project. Shared workspace settings can help teammates use consistent formatting and editing preferences.",
                    "A project can set its default formatter in .vscode/settings.json."),

                concept("Format Document",
                    "The formatter reorganises code layout according to rules. The keyboard shortcut depends on your operating system and keybindings. Use the Command Palette to find Format Document.",
                    "Format a function written on one line and inspect its indentation and line breaks."),

                worked("Explore an Unfamiliar Project",
                    "Start at a function call, jump to its definition, inspect its inputs and output, and find its references. Follow a small path through the code instead of opening every file.",
                    "From calculateTotal(items), go to the definition, inspect the calculation and find the screens that call it.")
            ],
            takeaways: [
                "Language tools analyse code structure.",
                "IntelliSense suggestions depend on available type information.",
                "Definition and references help navigate projects.",
                "Rename Symbol uses language information.",
                "Workspace settings can support consistent editing."
            ],
            questions: [
                quiz("What does Go to Definition help you find?",
                    ["Where a symbol is defined", "The editor theme", "Every file on the computer"], 0,
                    "It navigates to the symbol's definition."),
                quiz("What does Find References show?",
                    ["Only comments", "Places a symbol is used", "Only file sizes"], 1,
                    "References show usages of a symbol."),
                quiz("Why can suggestions differ between variables?",
                    ["Their colours differ", "Their filenames differ", "Their types may differ"], 2,
                    "Type information helps determine relevant methods.")
            ]
        }
    },
    {
        number: "2.5",
        title: "Environment Variables & Dotfile Customisation",
        notes: {
            coreIdea: "Environment variables provide configuration to programs. Shell settings can be saved in startup files, while project configuration can be kept separate from source code.",
            sections: [
                concept("What Is an Environment Variable?",
                    "An environment variable is a named value available to a process. Programs can read these values to adjust their behaviour. The same program can use different settings in different environments.",
                    "A development app might read APP_MODE=development to choose its display mode."),

                concept("Read a Variable",
                    "In Bash and zsh, a dollar sign before a variable name expands its value. echo prints the resulting text. A variable may be empty if it has not been set.",
                    'echo "$HOME" displays the home directory value.'),

                concept("Create a Variable",
                    "A shell variable belongs to the current shell. Exporting it makes the value available to programs started from that shell. The exact syntax differs between shells.",
                    'export APP_MODE=development\nnode -e \'console.log(process.env.APP_MODE)\''),

                concept("Session vs Persistent Settings",
                    "A value exported in one terminal usually lasts for that shell session and its child processes. A shell startup file can set personal preferences when a new interactive shell starts.",
                    "Bash often uses ~/.bashrc for interactive settings. zsh commonly uses ~/.zshrc."),

                concept("Dotfiles",
                    "Files whose names begin with a dot are often called dotfiles. Many store application or shell preferences. Different programs use different configuration files.",
                    "A shell startup file can contain a personal alias for opening a project folder."),

                concept("Understanding PATH",
                    "PATH contains directories that the shell searches for executable commands. Their order matters. Changing PATH can affect which program runs when you enter a command.",
                    'echo "$PATH" displays the configured search directories.'),

                compare("Personal vs Project Configuration", [
                    ["Personal Settings",
                     "Preferences for your own shell or editor.",
                     "A personal prompt layout."],
                    ["Project Settings",
                     "Values needed by one application or workspace.",
                     "A local app mode or display setting."]
                ]),

                worked("Read Configuration in Node.js",
                    "Node.js exposes environment variables through process.env. A program can use a default when an optional setting is absent. Keep example values simple.",
                    'const mode = process.env.APP_MODE || "development";\nconsole.log(mode);')
            ],
            takeaways: [
                "Environment variables are named configuration values.",
                "Export makes a shell value available to child processes.",
                "Startup files can apply personal preferences to new sessions.",
                "PATH controls command search directories.",
                "Programs can read configuration through process.env."
            ],
            questions: [
                quiz("What does export do in Bash?",
                    ["Makes a value available to child processes", "Creates a directory", "Formats code"], 0,
                    "Exported variables are inherited by programs started from the shell."),
                quiz("Where does Node.js read environment variables?",
                    ["document.env", "process.env", "window.folder"], 1,
                    "process.env provides access to environment values."),
                quiz("What does PATH describe?",
                    ["A file's contents", "A theme name", "Directories searched for commands"], 2,
                    "The shell searches directories in PATH.")
            ]
        }
    },
    {
        number: "2.6",
        title: "Package Management: apt & pip",
        notes: {
            coreIdea: "Package managers install and track software components. apt manages system packages on Ubuntu and Debian, while pip manages Python packages in a Python environment.",
            sections: [
                concept("What Is a Package?",
                    "A package is a distributed piece of software or a library. A package can depend on other packages. A package manager helps install and track these requirements.",
                    "A Python application may use a library that itself depends on several other libraries."),

                compare("apt vs pip", [
                    ["apt",
                     "Manages system packages on Debian-based Linux distributions such as Ubuntu.",
                     "apt show tree displays information about the tree package."],
                    ["pip",
                     "Manages Python packages for a selected Python environment.",
                     "python -m pip list displays installed Python packages."]
                ]),

                concept("Package Lists",
                    "A package manager uses information about available packages. On Ubuntu, apt update refreshes the package lists. This does not by itself upgrade all installed packages.",
                    "After refreshing the package list, you can inspect a package's available version."),

                concept("System Packages",
                    "System packages may provide command-line tools, libraries or other operating system components. Their management depends on the Linux distribution.",
                    "The tree command can display a directory hierarchy when the tool is installed."),

                concept("Python Package Installation",
                    "Using python -m pip associates pip with the selected Python interpreter. This helps avoid confusion when several Python installations exist.",
                    "Run python -m pip show requests to inspect the package in that environment."),

                concept("Dependencies",
                    "A dependency is another component a project needs. Some dependencies are direct, meaning your project uses them explicitly. Others are required by those packages.",
                    "A web library may rely on other Python libraries for its own functionality."),

                concept("Version Differences",
                    "A project can work on one machine and fail on another because package versions differ or a dependency is missing. Record the versions used for the project.",
                    "One machine uses a newer library version with a changed function name."),

                concept("Virtual Environments",
                    "A Python virtual environment gives a project a separate package installation area. Use it to keep different projects' dependencies separate.",
                    "Project A can use one version of a library while Project B uses another."),

                worked("Investigate a Missing Package",
                    "A missing-module error can mean the program is using a different interpreter or the package is absent from its environment. Check the interpreter and installed packages before changing anything.",
                    "If import requests fails, check python --version and python -m pip show requests in the project environment.")
            ],
            takeaways: [
                "apt and pip manage different kinds of packages.",
                "apt update refreshes package information.",
                "Use python -m pip to identify the intended interpreter.",
                "Dependencies can have their own dependencies.",
                "Virtual environments separate project packages."
            ],
            questions: [
                quiz("What does apt update primarily refresh?",
                    ["Available package information", "All user documents", "Python source code"], 0,
                    "It refreshes package lists."),
                quiz("Which command shows a Python package's details?",
                    ["pwd", "python -m pip show requests", "mkdir"], 1,
                    "pip show reports installed package information."),
                quiz("Why use separate Python environments?",
                    ["To change screen colours", "To remove all dependencies", "To isolate project packages"], 2,
                    "Separate environments reduce package version conflicts.")
            ]
        }
    },
    {
        number: "2.7",
        title: "Virtual Environments & Reproducible Setup Scripts",
        notes: {
            coreIdea: "A reproducible project records its dependencies and provides clear setup steps. Virtual environments isolate Python packages, and a setup script can repeat the same preparation.",
            sections: [
                concept("What Does Reproducible Mean?",
                    "A reproducible setup lets another person prepare a sufficiently similar environment using documented steps. Operating system, language version and package versions can all matter.",
                    "A teammate follows your setup instructions and can run the same project tests."),

                concept("Create a Virtual Environment",
                    "Python's venv module creates a directory containing an isolated Python environment. The directory is commonly named .venv. The system Python remains separate.",
                    "On macOS or Linux, run python3 -m venv .venv inside the project folder."),

                concept("Activate the Environment",
                    "Activation changes the current shell's command selection so that the environment's Python is used. Activation applies to that shell session. You can also use the environment's Python directly.",
                    "On macOS or Linux, run source .venv/bin/activate. Check the selected interpreter with python --version."),

                concept("Install Project Dependencies",
                    "Install the libraries needed by the project into its virtual environment. Use the selected interpreter's pip command to keep installation associated with that environment.",
                    "After activation, python -m pip install requests installs the package into that environment."),

                concept("requirements.txt",
                    "A requirements file lists packages to install. Pinned versions use == followed by a version number. A generated list can include both direct and indirect dependencies.",
                    "python -m pip freeze > requirements.txt records installed packages. Check the file before sharing it."),

                concept("Install from a Requirements File",
                    "A teammate can create a fresh environment and install the recorded dependencies. Version pins improve consistency, though operating system and Python version differences can still matter.",
                    "Run python -m pip install -r requirements.txt in the new environment."),

                concept("Setup Scripts",
                    "A setup script records repeated preparation steps in a file. Keep the steps understandable and stop when a required command fails. Review a script before running it.",
                    "A Bash script can create .venv and use .venv/bin/python to install the requirements."),

                worked("A Simple Setup Script",
                    "This example is for macOS or Linux with Python installed. It uses the virtual environment's interpreter directly. The script stops if a command fails.",
                    '#!/bin/bash\nset -e\npython3 -m venv .venv\n.venv/bin/python -m pip install -r requirements.txt\necho "Setup complete"'),

                concept("Test the Rebuild",
                    "Check the setup in a fresh practice directory or separate environment. Confirm the application runs and its expected tests pass. Do not delete an existing environment containing work you need.",
                    "A teammate prepares a fresh project copy, follows the README and runs the example program.")
            ],
            takeaways: [
                "venv separates Python package environments.",
                "Activation changes the current shell's selected Python.",
                "requirements.txt records package requirements.",
                "A setup script can repeat preparation steps.",
                "A fresh setup test helps reveal missing instructions."
            ],
            questions: [
                quiz("What does .venv usually contain?",
                    ["A virtual Python environment", "A browser tab", "A VS Code theme"], 0,
                    "The directory holds the project's environment."),
                quiz("How do you install listed requirements?",
                    ["python -m pip install -r requirements.txt", "python requirements.txt", "pwd"], 0,
                    "The -r option reads requirements from the file."),
                quiz("What best checks reproducibility?",
                    ["Changing the theme", "Preparing a fresh environment and running tests", "Counting filenames"], 1,
                    "A fresh setup exposes missing steps or dependencies.")
            ]
        }
    },
    {
        number: "2.8",
        title: "WSL & Remote SSH Workflows",
        notes: {
            coreIdea: "Development can take place in different computing environments. Identify where the editor, files and program are running so you can interpret paths and results correctly.",
            sections: [
                compare("Local and Separate Environments", [
                    ["Local Environment",
                     "The operating system and tools run on your current computer.",
                     "VS Code and Node.js both run on your Mac."],
                    ["WSL",
                     "Windows Subsystem for Linux provides a Linux environment on Windows.",
                     "A Windows computer can run an Ubuntu environment."],
                    ["Remote Environment",
                     "Some development work can run on another computer while you interact from your own device.",
                     "A project may be processed on a separate development machine."]
                ]),

                concept("Where Are the Files?",
                    "Each environment may have its own filesystem view. A path that exists in one environment may not appear the same way in another. Check the current workspace and terminal context.",
                    "A Windows path and a Linux path can use different formats."),

                concept("Where Does the Program Run?",
                    "The program runs wherever its interpreter or runtime is executing. An editor window alone does not tell you which machine or environment is running the code.",
                    "A Python program uses the packages installed with the Python interpreter that launched it."),

                concept("Environment Differences",
                    "Operating systems can differ in path formats, available commands and installed software. Record the environment used when describing how to reproduce a result.",
                    "A command written for Bash may not behave the same way in PowerShell."),

                concept("Read the Editor Context",
                    "Before interpreting a result, identify the workspace folder, active terminal and selected language interpreter. These may refer to different environments.",
                    "Check the displayed workspace and interpreter when a package appears missing."),

                worked("Explain a Different Result",
                    "Suppose the same project works in one environment and fails in another. Compare the runtime version, dependency list, working directory and input data. Record the differences before changing the project.",
                    "One Python interpreter has a required library installed while the other does not.")
            ],
            takeaways: [
                "WSL provides a Linux environment on Windows.",
                "Paths can differ between environments.",
                "The active runtime determines which packages are available.",
                "Record environment details when comparing results."
            ],
            questions: [
                quiz("What is WSL?",
                    ["A Linux environment on Windows", "A Python package", "An editor theme"], 0,
                    "WSL stands for Windows Subsystem for Linux."),
                quiz("Why can a package be visible in one environment only?",
                    ["The filename is shorter", "The interpreters and packages differ", "The editor has a sidebar"], 1,
                    "Each interpreter can have its own installed packages."),
                quiz("What should you compare when results differ?",
                    ["Only the theme", "Only screen size", "Runtime, dependencies and working directory"], 2,
                    "These differences can affect program behaviour.")
            ]
        }
    }
];

const revision = {
    moduleId: 0,
    title: "Development Environment Setup & Developer Productivity",
    coreIdea: "Build a clear development workflow using VS Code, terminals, language-aware editing, project configuration and reproducible Python environments. Check which tools and environment are actually running your code.",
    concepts: [
        {
            title: "VS Code Workspace",
            meaning: "A project folder and its editor context.",
            example: "Open Project-Atlas to view related files together."
        },
        {
            title: "Command Palette",
            meaning: "Searches available editor actions.",
            example: "Find Format Document using Ctrl+Shift+P."
        },
        {
            title: "Integrated Terminal",
            meaning: "A terminal session inside the editor.",
            example: "Run node app.js after saving."
        },
        {
            title: "Edit–Run–Check",
            meaning: "Repeat small edits and inspect actual output.",
            example: "Correct a calculation and rerun the program."
        },
        {
            title: "Extensions",
            meaning: "Optional editor features such as formatting and diagnostics.",
            example: "Use a formatter to keep indentation consistent."
        },
        {
            title: "IntelliSense",
            meaning: "Contextual code suggestions and information.",
            example: "See array methods after typing an array name."
        },
        {
            title: "Language Server",
            meaning: "Provides language-aware information to the editor.",
            example: "Navigate from a function call to its definition."
        },
        {
            title: "Rename Symbol",
            meaning: "Renames a code symbol using language information.",
            example: "Use F2 on a local variable and review changes."
        },
        {
            title: "Environment Variables",
            meaning: "Named values available to running programs.",
            example: "Read APP_MODE through process.env in Node.js."
        },
        {
            title: "Dotfiles",
            meaning: "Files often used for application or shell preferences.",
            example: "An interactive zsh configuration may use .zshrc."
        },
        {
            title: "PATH",
            meaning: "Directories searched for executable commands.",
            example: "The shell searches PATH when you enter a command."
        },
        {
            title: "apt",
            meaning: "A package manager used on Debian-based Linux systems.",
            example: "apt show tree displays package information."
        },
        {
            title: "pip",
            meaning: "A Python package installer.",
            example: "python -m pip list shows installed packages."
        },
        {
            title: "Virtual Environment",
            meaning: "A separate Python package environment.",
            example: "Create .venv for one project."
        },
        {
            title: "Requirements File",
            meaning: "A list of Python packages and optional version constraints.",
            example: "Install with python -m pip install -r requirements.txt."
        },
        {
            title: "Reproducible Setup",
            meaning: "Document and test the steps needed to prepare a project.",
            example: "Run the setup in a fresh practice copy and check the result."
        },
        {
            title: "WSL",
            meaning: "A Linux environment available on Windows.",
            example: "Use an Ubuntu environment on a Windows computer."
        }
    ],
    goldenPoints: [
        "Open the project folder for better editor context.",
        "Save files before running them.",
        "Check the terminal's working directory.",
        "Formatting does not guarantee correct behaviour.",
        "Review suggestions and test the result.",
        "Use definitions and references to navigate code.",
        "Environment variables provide configuration.",
        "Check which Python interpreter is active.",
        "apt manages system packages on supported distributions.",
        "pip manages Python packages.",
        "Virtual environments separate project dependencies.",
        "Record dependencies and test a fresh setup."
    ]
};

const subjectId = 2;

const subject = db.prepare(
    "SELECT id FROM subjects WHERE id = ?"
).get(subjectId);

if (!subject) {
    db.close();
    throw new Error("Subject 2 was not found.");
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

db.exec("BEGIN");

try {
    let moduleRecord = db.prepare(`
        SELECT id FROM modules
        WHERE subject_id = ? AND module_number = ?
    `).get(subjectId, 2);

    if (!moduleRecord) {
        const result = db.prepare(`
            INSERT INTO modules (subject_id, module_number, title)
            VALUES (?, ?, ?)
        `).run(subjectId, 2, revision.title);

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

    console.log("All 8 Computing Module 2 lessons saved!");
    console.log("Computing Module 2 revision saved!");
} finally {
    db.close();
}