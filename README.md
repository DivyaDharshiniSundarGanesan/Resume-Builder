# ResumeCraft — Live A4 Resume Builder

A fast, frontend-only Resume Builder built with **React + Vite** and plain CSS. Edit your resume on the left, watch an A4-proportioned live preview update instantaneously on the right, and export a **text-based, selectable, ATS-friendly A4 PDF** directly from your browser. No backend, no account, and 100% private via `localStorage`.

---

## Features

- **Instant Split-Screen & Mobile Tabs**
  - Desktop: two-column layout with independent scrolling for the editor and live A4 preview.
  - Mobile: sticky **Edit** / **Preview** tab switcher while keeping the printable DOM mounted.
- **7 Comprehensive Form Sections**
  1. **Personal Info** (name, title, email, phone, city, LinkedIn, GitHub/portfolio) with live email, phone, and URL validation.
  2. **Summary** with a live character counter.
  3. **Education** (multiple entries with degree, field, dates, location, GPA).
  4. **Experience & Internships** (role, company, employment type, current-role toggle, nested bullet points).
  5. **Projects** (name, tech stack, link, nested bullet points).
  6. **Skills** (tag-style input supporting Enter/comma entry and comma-separated paste).
  7. **Certifications & Achievements** (title, issuer, date, optional credential link).
- **Drag-to-Reorder + Keyboard Reordering**
  - Every list section (and every nested bullet list and skill tag) supports add, delete, HTML5 drag-to-reorder, and accessible Up/Down/Left/Right buttons.
- **3 Live-Switchable Templates & Typography Controls**
  - **Classic**: Single-column, traditional ATS-friendly layout.
  - **Modern**: Colored header banner with a dedicated sidebar for contact, skills, and certifications.
  - **Minimal**: Generous whitespace and airy two-column section labels.
  - Preset accent color swatches + custom color picker, 3 font choices (`Inter`, `Source Sans 3`, `Merriweather`), and a live font-size slider (`8.5pt`–`12pt`).
- **Productivity & Quality Extras**
  - **Auto-Save**: Every keystroke persists automatically to `localStorage`.
  - **Text-Based A4 PDF Export**: Powered by `react-to-print` with `@page { size: A4 portrait; }` and multi-page break rules (`break-inside: avoid`).
  - **Resume Tips Panel**: Live rule-based checks (summary length, action verbs at the start of bullets, quantified numbers/metrics, contact completeness, and skills count).
  - **Section Show/Hide Toggles**: Hide any section without deleting your data.
  - **JSON Export / Import**: Download your resume as `.json` and restore it later with schema normalization.
  - **Editor Light/Dark Mode**: Switch the editor theme while the resume sheet stays crisp white.
  - **Load Sample Data & Reset Confirmation**: One-click demo resume and accessible confirmation modal before clearing data.

---

## Folder Structure

```text
resume-builder/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   ├── variables.css
    │   ├── global.css
    │   ├── editor.css
    │   └── preview.css
    ├── data/
    │   ├── defaultResume.js
    │   └── sampleResume.js
    ├── hooks/
    │   ├── useLocalStorage.js
    │   ├── useTheme.js
    │   └── useDragReorder.js
    ├── utils/
    │   ├── validation.js
    │   ├── formatting.js
    │   ├── resumeTips.js
    │   └── jsonIO.js
    ├── components/
    │   ├── Header.jsx
    │   ├── Toolbar.jsx
    │   ├── MobileTabs.jsx
    │   ├── ResumeForm.jsx
    │   ├── TipsPanel.jsx
    │   ├── ConfirmModal.jsx
    │   ├── PreviewPane.jsx
    │   └── forms/
    │       ├── PersonalInfoForm.jsx
    │       ├── SummaryForm.jsx
    │       ├── EducationForm.jsx
    │       ├── ExperienceForm.jsx
    │       ├── ProjectsForm.jsx
    │       ├── SkillsForm.jsx
    │       ├── CertificationsForm.jsx
    │       └── BulletListEditor.jsx
    └── templates/
        ├── TemplateSections.jsx
        ├── ClassicTemplate.jsx
        ├── ModernTemplate.jsx
        └── MinimalTemplate.jsx
```

---

## Setup & Run Instructions

1. **Install dependencies** (requires Node.js 18+ and npm):
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (typically `http://localhost:5173`).

3. **Build for production**:
   ```bash
   npm run build
   ```
   Preview the production build locally with:
   ```bash
   npm run preview
   ```

4. **Exporting a Text-Based A4 PDF**:
   - Click **Export PDF** in the top-right header.
   - In the browser print dialog, select **Save as PDF**, ensure paper size is **A4**, and disable browser headers/footers if desired.

---

## Screenshots

> Add screenshots of your running application to `docs/screenshots/` and link them below:

| Desktop Split View (Light) | Desktop Split View (Dark Editor) |
| --- | --- |
| `![Desktop Light](./docs/screenshots/desktop-light.png)` | `![Desktop Dark](./docs/screenshots/desktop-dark.png)` |

| Modern & Minimal Templates | Mobile Preview Tab |
| --- | --- |
| `![Templates](./docs/screenshots/templates.png)` | `![Mobile Preview](./docs/screenshots/mobile-preview.png)` |
