<div align="center">

<img src="docs/logo.svg" alt="GradeMate logo" width="88" height="88">

# GradeMate

**GPA and CGPA calculator for SIT CSE students.**<br>
Pick your batch, grade your subjects, get your numbers. No sign-up, and nothing leaves your browser.

<br>

[![License](https://img.shields.io/github/license/abhishekscodes/gpa-calculator?style=for-the-badge&labelColor=181b22&color=5b8cff)](LICENSE)
[![Stars](https://img.shields.io/github/stars/abhishekscodes/gpa-calculator?style=for-the-badge&labelColor=181b22&color=5b8cff)](https://github.com/abhishekscodes/gpa-calculator/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/abhishekscodes/gpa-calculator?style=for-the-badge&labelColor=181b22&color=5b8cff)](https://github.com/abhishekscodes/gpa-calculator/commits)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/dependencies-none-5b8cff?style=flat-square&labelColor=181b22)

<br>

[Features](#features) ·
[How it works](#how-it-works) ·
[Getting started](#getting-started) ·
[Adapting it](#adapting-it-to-your-syllabus) ·
[Contributing](#contributing)

<br>

<p align="center">
  <img alt="GradeMate calculator showing a semester GPA result" src="docs/screenshot-dark.png" width="900">
</p>

</div>

<br>

> [!IMPORTANT]
> GradeMate is an independent student project, not an official college tool. Always check your final GPA and CGPA against your official grade sheet.

---

## About

GradeMate calculates your semester **GPA** and your overall **CGPA** for the SIT CSE curriculum. The subjects and credits for Semesters 1 to 6 are already filled in, so all you do is choose a grade for each subject.

It was built for the CSE department by a CSE student, and it works for both the junior and senior grading scales.

## Features

- **Semester GPA for Sem 1 to 6.** Every subject and its credit weight is pre-loaded. You only pick grades.
- **CGPA from any semesters you choose.** Enter two or more semester GPAs and get a credit-weighted CGPA, which is handy mid-course.
- **Batch-aware grade scales.** Juniors (2025-29 and above) and Seniors (2024 and below) have different grade tables, and the dropdowns adapt to your batch.
- **Honors mode.** One switch adds Honors 1 and 2 to Sem 5 and 6 and adjusts the credit totals.
- **Clear validation.** Subjects you forgot to grade are highlighted, and GPAs outside 0 to 10 are rejected with a message.
- **Dark-first design with a light theme.** Your theme choice is remembered, and the layout works from phones to wide desktops.
- **Private by design.** Everything is calculated in the browser. There is no backend, no account and no tracking.

## How it works

Every grade maps to grade points. Points are multiplied by the subject's credits, added up, and divided by the semester's total credits.

$$
\text{GPA} = \frac{\sum (\text{grade points} \times \text{credits})}{\sum \text{credits}}
$$

Your CGPA weights each semester GPA by that semester's total credits.

$$
\text{CGPA} = \frac{\sum (\text{GPA}_i \times \text{semester credits}_i)}{\sum \text{semester credits}_i}
$$

**Semester credits**

| Semester | 1 | 2 | 3 | 4 | 5 | 6 |
| :-- | :-: | :-: | :-: | :-: | :-: | :-: |
| Credits | 20 | 18 | 22 | 23 | 25 | 27 |
| Credits with Honors | 20 | 18 | 22 | 23 | 31 | 33 |

**Grade points**

| Grade | Juniors (2025-29 and above) | Seniors (2024 and below) |
| :-- | :-: | :-: |
| S | 10 | n/a |
| O | n/a | 10 |
| A+ | 9 | 9 |
| A | 8 | 8 |
| B+ | 7 | 7 |
| B | 6.5 | 6 |
| C+ | 6 | n/a |
| C | 5 | 5 |
| U, SA, W | 0 | 0 |

**Example.** Sem 1 GPA of 8.5 (20 credits) and Sem 2 GPA of 9.0 (18 credits):

```text
CGPA = (8.5 × 20 + 9.0 × 18) / (20 + 18) = 332 / 38 ≈ 8.737
```

Semester GPA is shown to 2 decimal places and CGPA to 3.

## Getting started

GradeMate is plain HTML, CSS and JavaScript. There is nothing to install and no build step.

```bash
git clone https://github.com/abhishekscodes/gpa-calculator.git
cd gpa-calculator
```

Then open `src/index.html` in your browser, and the calculator works.

To serve it the way a real host would (this is also what makes the tab icons load), use any local static server:

```bash
# Python 3
python -m http.server 8000 --directory src
```

Then visit `http://localhost:8000`. If you use VS Code, the Live Server extension does the same in one click.

### Deploying

GradeMate is a static site, so it runs on any host that serves static files. On Vercel or Netlify, import the repository, set the framework preset to **Other**, leave the build command empty, and set the root directory (Vercel) or publish directory (Netlify) to `src`.

## Project structure

```text
gpa-calculator/
├── docs/                 # Images used in this README
├── src/                  # The website itself
│   ├── index.html        # Page markup
│   ├── style.css         # Design tokens, layout, light and dark themes
│   ├── script.js         # Calculator logic and UI behaviour
│   ├── favicon.svg       # Tab icon (plus .ico and .png versions)
│   └── site.webmanifest  # Web app manifest
├── LICENSE
└── README.md
```

No dependencies and no build tooling. The only external request is Google Fonts (Bricolage Grotesque and Instrument Sans).

## Adapting it to your syllabus

All curriculum data lives in `src/script.js`. To use GradeMate for another department or regulation, update these three places and keep them in sync:

1. **Subjects and credits** are the `sem1Subjects` to `sem6Subjects` arrays inside `showSubjects()`.

   ```js
   const sem1Subjects = [
       { name: 'Engineering Graphics', credits: 4 },
       { name: 'Matrix and Calculus', credits: 4 },
       // ...
   ];
   ```

2. **Semester credit totals** are the `totalCredits` values in `showSubjects()` and the `credits` array in the CGPA handler near the bottom of the file.
3. **Grade scales** are the `<option>` lists in `showSubjects()` and the `gradePoints` objects in `calculateGPA()`.

## Contributing

Found a wrong credit value, a syllabus change, or a bug? Contributions are welcome.

1. Fork the repository and create a branch: `git checkout -b fix/sem-3-credits`
2. Make your change and check it by opening `src/index.html` in your browser
3. Commit and push, then open a pull request describing what changed and why

For syllabus corrections, please mention the semester and the source (for example, the latest curriculum PDF) so it can be verified. You can also [open an issue](https://github.com/abhishekscodes/gpa-calculator/issues).

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

## Author

Made with 💙 by **Abhishek Kumaran** · [@abhishekscodes](https://github.com/abhishekscodes)

If GradeMate saved you some arithmetic, consider leaving a ⭐ on the repo.
