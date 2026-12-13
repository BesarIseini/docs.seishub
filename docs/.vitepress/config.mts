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
            {text: "For authors", link: "/authors/", activeMatch: "/authors/"},
            {text: "Discord bot", link: "/bot"},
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
                        {text: "Steps (Python)", link: "/seiscode/steps"},
                        {text: "SeisTrace", link: "/seiscode/seistrace"},
                        {text: "SeisTime", link: "/seiscode/seistime"},
                        {text: "SeisThreads", link: "/seiscode/seisthreads"},
                        {text: "SeisStreams", link: "/seiscode/seisstreams"},
                        {text: "Class diagram", link: "/seiscode/class-diagram"},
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
