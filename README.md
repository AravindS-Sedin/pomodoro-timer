# Pomodoro Timer App Structure

Welcome to your project base structure! According to your rules, the code must be **typed and reasoned** by you, and no AI tools can generate the code logic for you.

## Project Structure Overview

```text
/
├── index.html     (HTML structure containing script tag module imports)
├── style.css      (Base CSS file for your clean and readable design)
└── js/
    ├── Timer.js   (Encapsulation of the core timer class/logic)
    ├── UI.js      (DOM manipulation separation module)
    └── main.js    (Your main execution setup and event bindings)
```

## How to Test During Development
Because of CORS issues with `type="module"` in local HTML files, you cannot just double-click `index.html`. 
Instead, you must run a small local server to serve these files:
- **VS Code**: Use the `Live Server` extensions.
- **Node**: Run `npx serve .` in this folder.
- **Python**: Run `python -m http.server 8000` in this folder.

## How to Submit (GitHub & Deployment)

### 1. Initialize Git and Push to GitHub
Open your terminal in this directory and run:

```bash
# Initialize a local git repository
git init

# Add all files and make an initial commit
git add .
git commit -m "Initial commit"

# Go to your Github Account (https://github.com/new), and create a new PUBLIC repository.
# Then link it to your newly created repository:
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git

# Push changes from local to Github
git push -u origin main
```
*Note: Make sure to `git add .` and `git commit -m "..."` + `git push` frequently as you start coding functionality.*

### 2. Deploy your Front-End 

**Option A: GitHub Pages (Easiest)**
1. Go to your repository on GitHub.
2. Click on **Settings** -> **Pages** (on the left menu).
3. Under "Build and deployment", set the source to `Deploy from a branch`.
4. Choose the `main` branch and `/root` folder. Click **Save**.
5. Your app URL will be visible there soon!

**Option B: Vercel or Netlify**
1. Log in to [Netlify](https://app.netlify.com/) or [Vercel](https://vercel.com/).
2. Click "Add New Site" or "New Project".
3. Import your GitHub repository.
4. Keep all build settings as defaults, as this is standard HTML/CSS/JS.
5. Click **Deploy**.

**Deliverables required by your test:** Make sure you provide both the Live App URL, and the Public GitHub URL upon submission! Good luck implementing the core components!
