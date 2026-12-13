# Import with AI

An AI can turn your lecture notes, exercises or past papers into quizzes and code problems in SeisHub's format. You import its answer, check the drafts, and send them for review like anything else.

## Steps

1. In the creator, press **Copy AI prompt**. The prompt explains the whole format to the AI, with the list of courses and topics and a complete working example.
2. Paste it into an AI chat and **add your notes at the end** (text, or attach the PDF/slides if the AI accepts files).
3. Save the AI's answer as a `.json` file, or keep it as text.
4. In the creator, open the import and choose the file. Each item is checked:
   - **Ready** items can be created as drafts or created and sent for review in one go;
   - **Needs fixing** lists what's wrong, so you can fix the file or ask the AI to fix it.
5. Open the drafts, preview them and correct anything the AI got wrong. **The AI makes mistakes**: check every answer before you submit.

## What one import can hold

- Up to **30 items**, quizzes and code problems mixed: `{"items": [ ... ]}`.
- A quiz can use a code problem from the same import: the problem gets `"ref": "short-name"`, and the quiz's code question says `"problem": "@short-name"`.
- A code problem's reference solution is run on every test during the import. If it fails a test, the problem is saved as a draft for you to fix.

## Tips

- Long notes give better results split up: one topic per import.
- Tell the AI the language you want ("in Macedonian", "in English and Albanian").
- Ask for the kind of material you need: "a midterm-style quiz with 20 questions", "3 easy and 2 medium Java problems".
- For math and statistics, ask for randomised questions; the prompt explains them. See [Randomised questions](./randomised).
