# Make the lab yours

The website lives in `/home/zackz/research` and uses Quarto. Run `quarto preview --host 127.0.0.1 --port 4200 --no-browser` there to preview it, then open http://localhost:4200. Run `quarto render` to generate `_site/` for hosting. No Node, npm, or JavaScript framework is required.

## Fill out `site-content.js`

- `name`: your display name or handle.
- `role`: what you do or study, in a short line.
- `intro`: one sentence introducing the site.
- `aboutLead` and `bio`: a short personal statement and your actual background.
- `interests`: topics or skills you want to show.
- `email`: your public contact email, or leave blank.
- `links`: your GitHub, LinkedIn, or other public links, with `label` and `url`.
- `projects`: two to four real projects. For each: title, category, year, one-line summary, description, tags, live URL, and source URL. Set `demo: false` after replacing sample material. Leave unavailable links blank. The `art` field can be `network`, `signal`, or `grid`.
- `nodes`: the subjects in your mind graph. Each has an ID, label, category, description, and x/y position (percentages).
- `edges`: pairs of node IDs that should be connected.

Keep strings in quotation marks, and separate entries with commas. Email and external links only appear when configured. The three research projects now summarize your actual local repositories. Their descriptions distinguish simulations, prototypes, and open research questions from validated results.

## Already personalized

Your display name is Zack Ning. The homepage, research graph, project dialogs, metadata, and research notes now describe CIT Research, Agentic AI Harness, and SOCOM Ignite.

Still add your public contact email and links, institution or preferred role, specific personal contributions or collaborators you want credited, and links to papers, code, or demos you want visitors to access.

The source documents used for these descriptions are listed below for maintenance; this guide is not copied into the public website:

- `C:\Users\Zackz\Documents\ChatGPT\CIT Research Project\README.md` and `PROJECT_CONTEXT_ALL_PLATFORMS.md`, plus recent project discussion about telemetry-subset selection.
- `C:\Users\Zackz\Documents\ChatGPT\Agentic AI Harness\docs\architecture\CURRENT_SYSTEM.md`, `docs\research\README.md`, and the repository README.
- `C:\Users\Zackz\Documents\ChatGPT\SOCOM Ignite\synthetic_rf\README.md`, `kinematics_3d\README.md`, and `matlab_radar\README.md`.

## Other edits

- `_quarto.yml`: update the website title and description. The document title uses the configured name after JavaScript loads, but this file controls site-wide metadata.
- `index.qmd`: the landing page structure, headline, and section text. Update `pagetitle` for search engines and browser tabs. Keep `title` empty to suppress Quarto’s automatic title block.
- `about.qmd`: your writing and research notes. This is regular Quarto Markdown.
- `styles.css`: colors, fonts, layout. The page uses Google Fonts with local fallbacks; all visual effects are generated locally.
- `app.js`: the particle scene, mind graph, and project dialogs.

## Included interactions

The hero reacts to the pointer. Switch between torus/sphere fields and pause motion. Motion defaults to off when the visitor requests reduced motion. Selecting graph nodes highlights connections and updates the detail panel. Project rows open accessible dialogs, closable with Escape or the close button. The layout adapts to mobile screens.

## Sharing

The generated `_site/` directory can be served by any static website host that supports Quarto output. No contact form backend is included; configured email uses the visitor’s mail app.

Original starter files are preserved under `.starter-backup/`. Do not publish that backup folder; Quarto only renders the two configured `.qmd` files and copies the listed resources.
