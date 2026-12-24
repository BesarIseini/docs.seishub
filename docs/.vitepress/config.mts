import {defineConfig} from "vitepress";

// docs.seishub.dev. Served from the domain's root (public/CNAME), so no `base` is needed.
export default defineConfig({
    lang: "en",
    title: "SeisHub Docs",
    description: "How to use SeisHub: quizzes, code problems, the SeisCode helpers and writing your own material.",
    cleanUrls: true,
    lastUpdated: true,
    head: [["meta", {name: "theme-color", content: "#4f46e5"}]],

    themeConfig: {
        siteTitle: "SeisHub Docs",
        nav: [
            {text: "Guide", link: "/guide/getting-started", activeMatch: "/guide/"},
            {text: "SeisCode", link: "/seiscode/", activeMatch: "/seiscode/"},
            {text: "Tutorials", link: "/tutorials/", activeMatch: "/tutorials/"},
            {text: "For authors", link: "/authors/", activeMatch: "/authors/"},
            {text: "Discord bot", link: "/bot/", activeMatch: "/bot/"},
            {text: "seishub.dev", link: "https://seishub.dev"},
        ],

        sidebar: {
            "/guide/": [
                {
                    text: "Guide",
                    items: [
                        {text: "Getting started", link: "/guide/getting-started"},
                        {text: "Account and login", link: "/guide/account"},
                        {text: "Taking a quiz", link: "/guide/quizzes"},
                        {text: "Question types", link: "/guide/question-types"},
                        {text: "Mock exams and review", link: "/guide/practice"},
                        {text: "Statistics", link: "/guide/statistics"},
                        {text: "Code problems", link: "/guide/code-problems"},
                        {text: "Shell scripts", link: "/guide/shell"},
                        {text: "Playground", link: "/guide/playground"},
                        {text: "R console", link: "/guide/r"},
                        {text: "Settings", link: "/guide/settings"},
                    ],
                },
            ],
            "/seiscode/": [
                {
                    text: "SeisCode helpers",
                    items: [
                        {text: "Overview", link: "/seiscode/"},
                        {text: "SeisViz", link: "/seiscode/seisviz"},
                        {text: "Simulate", link: "/seiscode/simulate"},
                        {text: "Stepping and playback", link: "/seiscode/playback"},
                        {text: "Steps (Python)", link: "/seiscode/steps"},
                        {text: "SeisTrace", link: "/seiscode/seistrace"},
                        {text: "SeisTime", link: "/seiscode/seistime"},
                        {text: "SeisThreads", link: "/seiscode/seisthreads"},
                        {text: "SeisStreams", link: "/seiscode/seisstreams"},
                        {text: "Exceptions", link: "/seiscode/exceptions"},
                        {text: "SeisAITrace (AI programs)", link: "/seiscode/seisaitrace"},
                        {text: "Class diagram", link: "/seiscode/class-diagram"},
                    ],
                },
            ],
            "/tutorials/": [
                {
                    text: "Tutorials",
                    items: [
                        {text: "Overview", link: "/tutorials/"},
                        {text: "Follow a search down a BST", link: "/tutorials/bst-insert"},
                        {text: "Fix an AVL tree that never rotates", link: "/tutorials/avl-rotation"},
                        {text: "BFS, Dijkstra and Prim on your graph", link: "/tutorials/dijkstra"},
                        {text: "Why is my solution too slow?", link: "/tutorials/too-slow"},
                        {text: "Recursion and memoization", link: "/tutorials/memoization"},
                        {text: "Find a deadlock", link: "/tutorials/deadlock"},
                        {text: "My output looks right but the test fails", link: "/tutorials/reading-input"},
                        {text: "Why does my HashSet keep duplicates?", link: "/tutorials/hashset-duplicates"},
                        {text: "Group and count with streams", link: "/tutorials/grouping-streams"},
                        {text: "Is it a Strategy or a State?", link: "/tutorials/design-patterns"},
                        {text: "Make a quiz from your notes", link: "/tutorials/quiz-from-notes"},
                    ],
                },
            ],
            "/authors/": [
                {
                    text: "For authors",
                    items: [
                        {text: "Writing for SeisHub", link: "/authors/"},
                        {text: "Import with AI", link: "/authors/ai-import"},
                        {text: "Quiz format", link: "/authors/quiz-format"},
                        {text: "Randomised questions", link: "/authors/randomised"},
                        {text: "Code problem format", link: "/authors/problem-format"},
                    ],
                },
                {
                    text: "Reference",
                    items: [
                        {text: "Questions", link: "/authors/reference/questions"},
                        {text: "Tasks: diagram, written, web", link: "/authors/reference/tasks"},
                        {text: "Algorithms by hand", link: "/authors/reference/algorithms"},
                        {text: "Content blocks and charts", link: "/authors/reference/content"},
                    ],
                },
            ],
            "/bot/": [
                {
                    text: "Discord bot",
                    items: [
                        {text: "Overview", link: "/bot/"},
                        {text: "Quizzes in Discord", link: "/bot/quizzes"},
                        {text: "Exams, schedules, deadlines", link: "/bot/semester"},
                        {text: "For moderators", link: "/bot/moderators"},
                    ],
                },
            ],
        },

        socialLinks: [{icon: "github", link: "https://github.com/BesarIseini/docs.seishub"}],
        editLink: {
            pattern: "https://github.com/BesarIseini/docs.seishub/edit/main/docs/:path",
            text: "Edit this page on GitHub",
        },
        search: {provider: "local"},
        outline: {level: [2, 3]},
        footer: {message: "SeisHub — made by FINKI students, for FINKI students."},
    },
});
