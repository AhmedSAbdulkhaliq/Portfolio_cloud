# AWS Cloud Engineer | Cloud Security Specialist Portfolio

A static, frontend-only interactive portfolio built with **HTML5**, **CSS3**, **Vanilla JavaScript (ES6+)**, **Bootstrap 5**, **Lucide Icons**, and **Three.js**. All personal metrics, sample projects, certifications, and social links are clearly structured as editable placeholders so you can customize them with your real experience without inventing claims.

---

## Project Structure

```text
aws-cloud-portfolio/
├── index.html
├── assets/
│   ├── css/
│   │   ├── themes.css         # Dark/Light theme CSS custom properties
│   │   ├── style.css          # Core design system, typography, components
│   │   ├── animations.css     # Compositor-only motion & reduced-motion rules
│   │   └── responsive.css     # Desktop, tablet, mobile & RTL rules
│   ├── js/
│   │   ├── portfolio-logic.js # Pure logic (terminal parser, contact validation, filters)
│   │   ├── translations.js    # English / Arabic dictionary + RTL/LTR switcher
│   │   ├── theme.js           # Dark/Light mode persistence
│   │   ├── animations.js      # Three.js 3D Cloud Core, particles, scroll reveal
│   │   ├── architecture.js    # Interactive AWS VPC Architecture Lab
│   │   ├── terminal.js        # Local Portfolio Terminal Simulator
│   │   ├── interactions.js    # Skills, AWS services, projects modal, contact & CV flow
│   │   └── main.js            # Application bootstrapper
│   ├── images/                # Project renders & SVG favicon
│   └── vendor/                # Local Bootstrap, Lucide & Three.js bundles (zero CDN dependency)
├── README.md
└── .gitignore
```

---

## 1. How to Open the Project Locally

Because all vendor libraries (`bootstrap`, `lucide`, `three`) are bundled locally inside `assets/vendor/`, the portfolio works immediately with zero backend, database, or API keys:

- **Direct Browser Open**: Double-click `index.html` in your file explorer to open it directly in Chrome, Edge, or Firefox.
- **VS Code Live Server**: Open the folder in VS Code, right-click `index.html`, and select **Open with Live Server**.
- **Optional Local Static Server**: Run `npx serve .` or `python3 -m http.server 8080`.

---

## 2. How to Customize Personal Information

- **Hero, Bio, Availability & Bilingual Text**: Open `assets/js/translations.js` and edit the `TRANSLATIONS.en` and `TRANSLATIONS.ar` objects (for example `heroAvailability`, `heroLead`, `aboutBioP1`, `aboutBioP2`, and placeholder stats `stat1Value`–`stat4Value`).
- **Footer Copyright & Name**: Update `[Your Name Here]` in `index.html` inside the `<footer>` element.
- **Skills**: Edit `SKILLS_DATA` in `assets/js/interactions.js` to adjust skill items or bar levels.

---

## 3. How to Replace Sample Projects

The six projects in `assets/js/interactions.js` (`PROJECTS_DATA`) are clearly labeled as editable sample templates:

1. Open `assets/js/interactions.js` and locate `PROJECTS_DATA`.
2. Replace `titleEn` / `titleAr`, `shortEn` / `shortAr`, `tech`, `detailsEn` / `detailsAr`, and `githubUrl` with your completed projects.
3. Place custom thumbnails inside `assets/images/` and update the `image` path on each project object.

---

## 4. How to Add Real Certifications

1. Open `assets/js/interactions.js` and locate `CERTS_DATA`.
2. Update `statusEn` / `statusAr` (for example `"Verified Credential · Active"`), add your credential ID or Credly verification link in `credentialPlaceholder`, and adjust the certification list as needed.

---

## 5. How to Replace Social Links

1. Update `CONTACT_CONFIG` at the top of `assets/js/interactions.js` (`recipientEmail`, `githubUrl`, `linkedinUrl`).
2. Update the matching `href` attributes and display text in the **GitHub & Professional Links** section (`#links`) and Contact card in `index.html`.
3. Update the `contact` response lines in `assets/js/portfolio-logic.js` so the Terminal Simulator matches your real links.

---

## 6. How to Add Your Own CV

By default, clicking **Download CV** calls `downloadCvPlaceholder()` in `assets/js/interactions.js`, which generates an editable `.txt` resume template. To link your real PDF resume:

1. Save your resume as `assets/images/My_AWS_Cloud_CV.pdf` (or create `assets/files/My_AWS_Cloud_CV.pdf`).
2. Replace `<button type="button" data-cv-download ...>` in `index.html` with:
   ```html
   <a href="./assets/files/My_AWS_Cloud_CV.pdf" download class="btn-cloud-secondary">Download CV</a>
   ```

---

## 7. How to Publish Using GitHub Pages

1. Initialize a Git repository and push your files (`index.html`, `assets/`, `README.md`) to a GitHub repository.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repository-name>/`.

---

## 8. How to Deploy Using Netlify

1. Log in to [Netlify](https://www.netlify.com/) and click **Add new site**.
2. Either **Deploy manually** by dragging and dropping the project folder onto Netlify Drop, or **Import an existing project** from GitHub (leave Build command empty and Publish directory as `.`).
3. Netlify automatically provisions HTTPS and serves `index.html`.

---

## 9. How to Connect a Custom Domain

1. In **GitHub Pages** (**Settings → Pages → Custom domain**) or **Netlify** (**Domain management → Add a domain**), enter your domain (e.g. `portfolio.yourdomain.com`).
2. Add the recommended `CNAME` or `A` DNS records at your domain registrar (or **AWS Route 53**).
3. Enable **Enforce HTTPS** once DNS propagation completes.

---

## 10. Migrating to a Backend Later

Currently, the contact form validates inputs client-side and generates a `mailto:` email draft. If you later add a backend (such as **AWS API Gateway + AWS Lambda + Amazon SES**, or a form service like Formspree):

1. Open `assets/js/interactions.js` inside `initContactForm()`.
2. After `if (!validation.valid) return;`, send a `fetch('https://your-api-endpoint.example/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fields) })` request.
3. Add server-side validation, rate limiting, and CAPTCHA/turnstile verification on your API endpoint—never embed secret credentials in frontend JavaScript.
