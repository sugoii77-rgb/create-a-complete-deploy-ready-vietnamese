# 베트남어 카라오케 회화 학습 앱

Korean beginners can practice practical Vietnamese conversation through karaoke-style repetition. This is a pure static web app with no backend, ready for GitHub Pages-style hosting or Vercel static deployment.

## Project Structure

```text
index.html
style.css
app.js
data.js
audio/
README.md
```

## Features

- Karaoke learning mode with sentence-by-sentence playback
- Highlighted active sentence and animated playback progress
- Previous, next, repeat, play, and pause controls
- Korean translations with hide/show toggle
- Clickable Vietnamese words with Korean meaning and pronunciation hints
- Local mp3-only audio system
- Missing audio message: `원어민 음원 필요`
- Meaning quiz and listening quiz
- Score saved with `localStorage`
- Unknown word vocabulary list saved with `localStorage`
- Mobile-first dark karaoke UI

## Add MP3 Files

Place sentence audio files in the `audio/` folder with these exact filenames:

```text
audio/001.mp3
audio/002.mp3
audio/003.mp3
...
audio/020.mp3
```

Optional word-level audio can also be added using the filenames already defined in `data.js`, for example:

```text
audio/001-xin.mp3
audio/001-chao.mp3
audio/002-ten.mp3
```

The app does not use browser speech synthesis. If an mp3 file is missing, the UI shows `원어민 음원 필요`.

## Edit Lesson Data

All sentence and word data lives in `data.js`.

Each sentence includes:

- `id`
- `vietnamese`
- `korean`
- `pronunciation`
- `audio`
- `words[]`

Keep audio paths relative, such as `audio/001.mp3`.

## Run Locally

Because this is a static app, you can open `index.html` directly in a browser. For a local web server, run:

```bash
npx serve .
```

Then open the local URL shown in the terminal.

## Upload to GitHub

1. Create a new GitHub repository.
2. Upload these files and folders:
   - `index.html`
   - `style.css`
   - `app.js`
   - `data.js`
   - `audio/`
   - `README.md`
3. Commit the files to the default branch.

## Deploy to Vercel

1. Go to Vercel and choose **Add New Project**.
2. Import your GitHub repository.
3. Keep the framework preset as **Other** or static HTML.
4. Leave build command empty.
5. Set output directory to `.` if Vercel asks.
6. Click **Deploy**.

No environment variables or backend services are required.
