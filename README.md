# Year 11 Mathematics Standard holiday preparation

Seven independent lessons revise Year 10 algebra, formulas and percentages. Each lesson combines 15 to 20 minutes of examples, paper attempts and readiness checks with about 40 minutes of textbook practice.

| Standard lesson | Focus | Original Advanced lesson |
| --- | --- | --- |
| 1 | Index laws with integer indices | 1 |
| 2 | Expanding brackets | 3 |
| 3 | Linear equations with brackets | 10 |
| 4 | Linear equations with fractions | 11 |
| 5 | Applying formulas | New Standard lesson |
| 6 | Using percentages | New Standard lesson |
| 7 | Applying percentages | New Standard lesson |

Students complete one reflection after each unit. The January 2027 calendar offers seven morning sessions and an iCalendar download. Calendar ticks and reflections use browser storage specific to the Standard course. Each homework slide has a Standard and an Advanced textbook tab. Students complete the set for their edition of CambridgeMATHS NSW Year 10 (third edition, 2024).

## Project structure

- `index.qmd` contains the program instructions and unit links.
- `study-calendar.qmd` and `assets/january-2027-study.ics` provide the same seven study dates.
- `courses/year-11-standard/holiday-preparation/` contains the unit pages, reflection summary and lessons.
- `assets/` contains the local styles, lesson controls and browser storage scripts.
- `_quarto.yml` configures the website. `.quarto-version` pins the version used locally and by GitHub Actions.

## Edit a lesson

Edit the relevant slide fragments in `lessons/lesson-N/` inside the course folder. The lesson master, `lessons/lesson-N.qmd`, includes the fragments in display order. Update both the unit page and calendar if a lesson changes name or position. The last slide of each unit links to its reflection.

Keep the assigned textbook questions until the teacher requests a homework change. See [AGENTS.md](AGENTS.md) for the teaching, verification and approval requirements.

## Preview and render

Install Quarto 1.11.9, the version in `.quarto-version`. From the repository root, run `quarto preview` to view the site locally. Run `quarto render` to build the full site into `_site/`. Generated files are excluded from Git.

## Publish on GitHub Pages

1. Open Settings → Pages. Set Source to GitHub Actions.
2. Commit the approved source to `main`. Pushes and pull requests run the build check.
3. When publication is requested, open Actions → Build and publish Quarto → Run workflow. Select `main`.
4. Wait for the deployment job to finish. GitHub displays the live address in the deployment.

The workflow reads the pinned Quarto version, renders the project, uploads `_site/` and deploys only on a manual run from `main`.
