const lesson11 = {
    coreIdea: `
        Our brain often gives us quick answers. These answers
        can feel correct even when we haven't checked them.
        This lesson teaches us to separate observations from
        assumptions and use evidence to check our understanding.
    `,

    sections: [
        {
            type: "comparison",
            title: "System 1 and System 2",
            cards: [
                {
                    title: "System 1 — Fast Thinking",
                    explanation: `
                        System 1 works automatically. It uses familiar
                        patterns and past experience to give quick
                        answers without much effort. It is useful
                        in everyday life, but it can miss details.
                    `,
                    example: `
                        Recognising a friend's face or knowing
                        that 2 + 2 = 4 immediately.
                    `
                },
                {
                    title: "System 2 — Slow Thinking",
                    explanation: `
                        System 2 requires attention and effort.
                        It helps us work through problems,
                        compare information and check our
                        first answers. It can also make mistakes.
                    `,
                    example: `
                        Calculating 17 × 24 step by step or
                        checking the conditions in an exam question.
                    `
                }
            ]
        },

        {
            type: "concept",
            title: "Observation vs Assumption",
            explanation: `
                An observation is something you actually notice.
                An assumption is a conclusion you accept without
                enough evidence. Sometimes we add our own
                interpretation without noticing that we have.
            `,
            example: `
                After watching a moving pattern, a stationary
                word may appear to move. You experienced movement,
                but the word itself stayed in the same position.
                Checking its position separates the experience
                from the claim that the word moved.
            `
        },

        {
            type: "worked-example",
            title: "Why Confidence Can Be Misleading",
            explanation: `
                Confidence is how sure you feel about an answer.
                Evidence is information you can check.
                Feeling sure does not make an answer correct.
            `,
            example: `
                A bat and ball cost ₹110 together.
                The bat costs ₹100 more than the ball.

                If the ball costs ₹10, the bat costs ₹110.
                Their total would be ₹120, so this fails.

                The ball costs ₹5 and the bat costs ₹105.
                Their total is ₹110 and their difference is ₹100.
                Both conditions are satisfied.
            `
        },

        {
            type: "concept",
            title: "Familiarity vs Understanding",
            explanation: `
                Reading something repeatedly makes it familiar.
                You may recognise every sentence and feel ready
                for a test. Understanding means you can explain
                or apply the idea yourself.
            `,
            example: `
                A student reads a program twice and feels
                ready for a viva. When asked to explain the
                first step without notes, the student struggles.

                A better check is to close the notes and explain
                a fresh example in their own words.
            `
        },

        {
            type: "concept",
            title: "How to Check a Claim",
            explanation: `
                A claim is a statement someone says is true.
                First identify exactly what is being claimed.
                Separate what you observed from what you assumed.
                Choose a check that could support or challenge
                the claim. Then keep, change or pause your answer
                based on the result.
            `,
            example: `
                A classmate says they can solve a new problem
                because they recognised the examples in a slide.
                Ask them to try a fresh problem without the slide.
                This checks their ability to apply the concept.
            `
        },

        {
            type: "concept",
            title: "Learning From Mistakes",
            explanation: `
                A mistake gives information about one attempt.
                It does not define your ability. Find the step
                you missed, understand it and try again.
                Changing your answer after checking is part
                of learning.
            `,
            example: `
                You read a sentence but miss a repeated word.
                Point to each word and read it again.
                You can now see what your first reading missed.
            `
        },

        {
            type: "worked-example",
            title: "Applying the Idea — Paper Bridge",
            explanation: `
                Watching someone complete a task can make
                you feel that you understand it. Trying the
                task yourself gives better evidence.
            `,
            example: `
                Your teammate builds a paper bridge that holds
                ten coins. You watch and feel ready to build one.
                Make your own bridge without the video and
                test how many coins it holds.
            `
        },

        {
            type: "concept",
            title: "Respectful Discussion",
            explanation: `
                Students can reconsider their answers more
                comfortably when mistakes are discussed
                respectfully. Ask what evidence supports an
                answer and give people time to reconsider.
            `,
            example: `
                A classmate changes their answer after noticing
                a repeated word. Ask what they noticed and
                listen to their explanation.
            `
        }
    ],

    takeaways: [
        "System 1 gives fast, automatic responses.",
        "System 2 helps us think carefully and check answers.",
        "Observations and assumptions are different.",
        "Confidence alone cannot prove an answer.",
        "Familiarity does not guarantee understanding.",
        "Trying a fresh example helps test understanding.",
        "Mistakes can show what to improve.",
        "Evidence helps us keep or revise an answer."
    ],

    questions: [
    {
        question: "Which example mainly uses System 1?",
        options: [
            "Solving a new maths problem",
            "Recognising a familiar face",
            "Comparing two arguments"
        ],
        correct: 1,
        explanation: "System 1 recognises familiar patterns automatically."
    },
    {
        question: "Does feeling confident guarantee a correct answer?",
        options: [
            "Yes, always",
            "Only in exams",
            "No, evidence is needed"
        ],
        correct: 2,
        explanation: "Confidence is a feeling. Evidence helps verify an answer."
    },
    {
        question: "A bat and ball cost ₹110 together. The bat costs ₹100 more than the ball. What does the ball cost?",
        options: ["₹10", "₹5", "₹15"],
        correct: 1,
        explanation: "The ball costs ₹5 and the bat ₹105. Their total is ₹110."
    }
]
};

module.exports = lesson11;