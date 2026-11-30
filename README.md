# Mit Beladiya · The Journey

An interactive portfolio: visitors **walk a pixel-art character** through your story.
Scrolling moves the world sideways while the day passes from dawn to night.

| Level | What it is |
|---|---|
| 1 · Origin | Home: bio and a fun fact |
| 2 · Skill Forge | Each skill is a gem you collect while walking |
| 3 · Projects | Each project is a tower; walking past opens its quest card |
| 4 · The Road | Signposts for education and experience |
| 5 · Trophy Hall | Achievements |
| 6 · Portal | Contact links |

Extras: XP bar, clickable mini-map (or keys `1`–`6`), 8-bit sound toggle, click the
character to make it talk, and the Konami code `↑↑↓↓←→←→BA` for rainbow mode.
A plain **Classic view** (`/?classic`) shows the same content for recruiters in a hurry.

## Edit your content
Everything lives in **`src/data/profile.ts`**. Add a skill and a new gem appears;
add a project and a new tower appears. Search the file for `TODO` to find the
blanks (email, GitHub, project links, resume).

- Project screenshots: put them in `public/projects/` and set `image: '/projects/x.png'`.
- Resume: put `resume.pdf` in `public/` and set `resume: '/resume.pdf'`.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy (free)
- **Vercel:** import the repo; the defaults work.
- **Netlify:** build command `npm run build`, publish directory `dist`.
