const fs = require('fs');
const path = require('path');

const rootDir = 'c:\\smriti_dev\\Full-STACK-PROJECT\\SkillHub';

// Create directories
const dirs = ['pages', 'css', 'js', 'assets/images', 'assets/icons', 'assets/mentors'];
dirs.forEach(d => {
  const dirPath = path.join(rootDir, d);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
});

// Read existing files
const htmlContent = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const cssContent = fs.readFileSync(path.join(rootDir, 'style.css'), 'utf8');
const jsContent = fs.readFileSync(path.join(rootDir, 'script.js'), 'utf8');

// 1. Split CSS
const mediaQueryStart = cssContent.indexOf('/* =========================\n   MEDIA QUERIES');
let mainCss = cssContent;
let responsiveCss = '';
if (mediaQueryStart !== -1) {
  // Extract media queries to the end, EXCEPT the new skill profiling form added after
  const skillProfilingStart = cssContent.indexOf('/* =========================\n   SKILL PROFILING FORM');
  if (skillProfilingStart !== -1 && skillProfilingStart > mediaQueryStart) {
     responsiveCss = cssContent.substring(mediaQueryStart, skillProfilingStart);
     mainCss = cssContent.substring(0, mediaQueryStart) + cssContent.substring(skillProfilingStart);
  } else {
     responsiveCss = cssContent.substring(mediaQueryStart);
     mainCss = cssContent.substring(0, mediaQueryStart);
  }
}
fs.writeFileSync(path.join(rootDir, 'css', 'style.css'), mainCss);
fs.writeFileSync(path.join(rootDir, 'css', 'responsive.css'), responsiveCss);

// 2. Split JS
// FAQ JS
const faqMatch = jsContent.match(/\/\/ 5\. FAQ Accordion[\s\S]*?(?=\/\/ 6\. Animated Counters)/);
const faqJs = faqMatch ? faqMatch[0] : '';

// Dashboard JS
const counterMatch = jsContent.match(/\/\/ 6\. Animated Counters[\s\S]*?(?=\/\/ 7\. Modals)/);
const dashboardJs = counterMatch ? counterMatch[0] : '';

// Remove them from main JS
let scriptJs = jsContent.replace(faqJs, '').replace(dashboardJs, '');
fs.writeFileSync(path.join(rootDir, 'js', 'script.js'), scriptJs);
fs.writeFileSync(path.join(rootDir, 'js', 'dashboard.js'), dashboardJs);
fs.writeFileSync(path.join(rootDir, 'js', 'faq.js'), faqJs);

// 3. Split HTML (Helper to extract sections)
function extractSection(id) {
  const regex = new RegExp(`<!-- .*? -->\\s*<section id="${id}"[\\s\\S]*?</section>`, 'i');
  const match = htmlContent.match(regex);
  return match ? match[0] : '';
}

const exploreHtml = extractSection('profiling') + '\n' + extractSection('ideas');
const mentorsHtml = extractSection('mentors');
const resourcesHtml = extractSection('resources');
const dashboardHtml = extractSection('dashboard');

// Extract modals
const modalsMatch = htmlContent.match(/<!-- MODALS -->[\s\S]*?(?=<script)/);
const modalsHtml = modalsMatch ? modalsMatch[0] : '';

// Generate Template
const head = `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>EntreSkill Hub</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Nunito:wght@400;600;700&family=Poppins:wght@500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="../css/style.css">
  <link rel="stylesheet" href="../css/responsive.css">
</head>
<body>`;

const navbar = `
  <header class="navbar" id="navbar">
    <div class="container nav-container">
      <a href="../index.html" class="logo">EntreSkill <span>Hub</span></a>
      <nav class="nav-links" id="nav-links">
        <a href="../index.html" class="nav-link">Home</a>
        <a href="explore.html" class="nav-link">Explore</a>
        <a href="../index.html#roadmap" class="nav-link">Roadmap</a>
        <a href="mentors.html" class="nav-link">Mentors</a>
        <a href="dashboard.html" class="nav-link">Dashboard</a>
      </nav>
      <div class="nav-actions">
        <button id="theme-toggle" class="icon-btn" aria-label="Toggle Dark Mode"><i class="fa-solid fa-moon"></i></button>
        <a href="login.html" class="btn btn-outline nav-btn">Login</a>
        <a href="register.html" class="btn btn-primary nav-btn">Register</a>
        <button class="hamburger" id="hamburger"><i class="fa-solid fa-bars"></i></button>
      </div>
    </div>
  </header>
  <main style="padding-top: 80px; min-height: 80vh;">`;

const footer = `
  </main>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="../index.html" class="logo">EntreSkill <span>Hub</span></a>
          <p>Empowering grassroots entrepreneurs.</p>
        </div>
      </div>
    </div>
  </footer>
  <script src="../js/script.js"></script>
</body>
</html>`;

fs.writeFileSync(path.join(rootDir, 'pages', 'explore.html'), head + navbar + exploreHtml + footer);
fs.writeFileSync(path.join(rootDir, 'pages', 'mentors.html'), head + navbar + mentorsHtml + footer);
fs.writeFileSync(path.join(rootDir, 'pages', 'resources.html'), head + navbar + resourcesHtml + footer);

let dashboardPage = head + navbar + dashboardHtml + footer;
dashboardPage = dashboardPage.replace('<script src="../js/script.js"></script>', '<script src="../js/script.js"></script>\n  <script src="../js/dashboard.js"></script>');
fs.writeFileSync(path.join(rootDir, 'pages', 'dashboard.html'), dashboardPage);

// Login and Register Pages
const loginHtml = `
<section class="section">
  <div class="container" style="max-width: 500px; margin: 0 auto;">
    <div class="glass-card text-center">
      <h3>Welcome Back</h3>
      <p>Login to your EntreSkill Hub account.</p>
      <form class="auth-form" onsubmit="event.preventDefault();">
        <div class="form-group"><label>Email</label><input type="email" required></div>
        <div class="form-group"><label>Password</label><input type="password" required></div>
        <button class="btn btn-primary btn-full">Login</button>
      </form>
    </div>
  </div>
</section>`;
fs.writeFileSync(path.join(rootDir, 'pages', 'login.html'), head + navbar + loginHtml + footer);

const registerHtml = `
<section class="section">
  <div class="container" style="max-width: 500px; margin: 0 auto;">
    <div class="glass-card text-center">
      <h3>Create an Account</h3>
      <form class="auth-form" onsubmit="event.preventDefault();">
        <div class="form-group"><label>Name</label><input type="text" required></div>
        <div class="form-group"><label>Email</label><input type="email" required></div>
        <div class="form-group"><label>Password</label><input type="password" required></div>
        <button class="btn btn-primary btn-full">Register</button>
      </form>
    </div>
  </div>
</section>`;
fs.writeFileSync(path.join(rootDir, 'pages', 'register.html'), head + navbar + registerHtml + footer);

// Modify index.html
let newIndexHtml = htmlContent
  .replace(exploreHtml, '')
  .replace(mentorsHtml, '')
  .replace(resourcesHtml, '')
  .replace(dashboardHtml, '')
  .replace(modalsHtml, '');

// Update links in index.html
newIndexHtml = newIndexHtml
  .replace(/href="#ideas"/g, 'href="pages/explore.html"')
  .replace(/href="#mentors"/g, 'href="pages/mentors.html"')
  .replace(/href="#dashboard"/g, 'href="pages/dashboard.html"')
  .replace(/href="style.css"/g, 'href="css/style.css"\n  <link rel="stylesheet" href="css/responsive.css"')
  .replace(/<script src="script.js"><\/script>/g, '<script src="js/script.js"></script>\n  <script src="js/faq.js"></script>')
  .replace(/data-modal="login-modal"/g, 'href="pages/login.html"')
  .replace(/data-modal="register-modal"/g, 'href="pages/register.html"');

fs.writeFileSync(path.join(rootDir, 'index.html'), newIndexHtml);

// Create README.md
fs.writeFileSync(path.join(rootDir, 'README.md'), '# EntreSkill Hub\\n\\nA modern, fully responsive frontend-only website for skill-to-startup enablement.\\n\\n## Technologies\\n- HTML5\\n- CSS3\\n- Vanilla JS\\n');

console.log('Restructuring complete!');
