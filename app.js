const http = require('http');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Jim Bui — Senior Cloud & Systems Engineer</title>
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0e0f11;
    --surface: #16181c;
    --border: #2a2d35;
    --accent: #4f9cf9;
    --accent2: #a78bfa;
    --text: #e8eaf0;
    --muted: #6b7280;
    --dim: #9ca3af;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-weight: 300;
    line-height: 1.7;
    min-height: 100vh;
    padding: 0;
  }

  /* Subtle grid bg */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(var(--border) 1px, transparent 1px),
      linear-gradient(90deg, var(--border) 1px, transparent 1px);
    background-size: 48px 48px;
    opacity: 0.25;
    pointer-events: none;
    z-index: 0;
  }

  .wrapper {
    position: relative;
    z-index: 1;
    max-width: 860px;
    margin: 0 auto;
    padding: 60px 32px 100px;
  }

  /* ── Header ── */
  header {
    border-bottom: 1px solid var(--border);
    padding-bottom: 40px;
    margin-bottom: 48px;
    animation: fadeUp 0.6s ease both;
  }

  .eyebrow {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 12px;
  }

  h1 {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(42px, 6vw, 64px);
    font-weight: 400;
    line-height: 1.1;
    letter-spacing: -0.02em;
    color: var(--text);
    margin-bottom: 8px;
  }

  h1 em {
    font-style: italic;
    color: var(--accent2);
  }

  .subtitle {
    font-size: 15px;
    color: var(--dim);
    margin-bottom: 24px;
    max-width: 580px;
  }

  .contact-row {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    align-items: center;
  }

  .contact-row a, .contact-row span {
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    color: var(--muted);
    text-decoration: none;
    transition: color 0.2s;
  }

  .contact-row a:hover { color: var(--accent); }

  .clearance-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(79,156,249,0.08);
    border: 1px solid rgba(79,156,249,0.25);
    border-radius: 4px;
    padding: 4px 10px;
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: var(--accent);
    letter-spacing: 0.06em;
    margin-left: auto;
  }

  .clearance-badge::before {
    content: '';
    width: 6px; height: 6px;
    background: var(--accent);
    border-radius: 50%;
    animation: pulse 2s ease-in-out infinite;
  }

  /* ── Sections ── */
  section {
    margin-bottom: 52px;
    animation: fadeUp 0.6s ease both;
  }

  section:nth-child(2) { animation-delay: 0.1s; }
  section:nth-child(3) { animation-delay: 0.2s; }
  section:nth-child(4) { animation-delay: 0.3s; }
  section:nth-child(5) { animation-delay: 0.4s; }

  .section-label {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  /* ── Certs ── */
  .cert-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 12px;
  }

  .cert-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 14px 16px;
    transition: border-color 0.2s, transform 0.2s;
  }

  .cert-card:hover {
    border-color: rgba(79,156,249,0.4);
    transform: translateY(-2px);
  }

  .cert-name {
    font-size: 13px;
    font-weight: 500;
    color: var(--text);
    line-height: 1.4;
  }

  .cert-issuer {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    color: var(--muted);
    margin-top: 4px;
  }

  /* ── Experience ── */
  .job {
    position: relative;
    padding: 28px 28px 28px 32px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    margin-bottom: 16px;
    transition: border-color 0.2s;
  }

  .job:hover { border-color: rgba(167,139,250,0.3); }

  .job-header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 4px;
  }

  .job-title {
    font-family: 'DM Serif Display', serif;
    font-size: 18px;
    font-weight: 400;
    color: var(--text);
  }

  .job-dates {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: var(--muted);
    white-space: nowrap;
    padding-top: 4px;
  }

  .job-company {
    font-size: 13px;
    color: var(--accent2);
    margin-bottom: 16px;
    font-weight: 500;
  }

  .job ul {
    list-style: none;
    padding: 0;
  }

  .job ul li {
    font-size: 14px;
    color: var(--dim);
    line-height: 1.65;
    padding: 5px 0 5px 18px;
    position: relative;
    border-bottom: 1px solid rgba(255,255,255,0.04);
  }

  .job ul li:last-child { border-bottom: none; }

  .job ul li::before {
    content: '›';
    position: absolute;
    left: 0;
    color: var(--accent2);
    font-size: 16px;
    line-height: 1.5;
  }

  /* ── Tags highlight ── */
  .tag {
    display: inline;
    background: rgba(79,156,249,0.1);
    color: var(--accent);
    border-radius: 3px;
    padding: 0 4px;
    font-size: 12px;
    font-family: 'DM Mono', monospace;
  }

  /* ── Education ── */
  .edu-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 24px 28px;
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .edu-icon {
    width: 44px; height: 44px;
    background: rgba(167,139,250,0.1);
    border: 1px solid rgba(167,139,250,0.2);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
  }

  .edu-degree { font-size: 15px; font-weight: 500; color: var(--text); }
  .edu-school { font-size: 13px; color: var(--dim); margin-top: 2px; }

  /* ── Footer ── */
  footer {
    text-align: center;
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: var(--muted);
    padding-top: 40px;
    border-top: 1px solid var(--border);
  }

  /* ── Animations ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  @media (max-width: 600px) {
    .wrapper { padding: 40px 20px 80px; }
    .clearance-badge { margin-left: 0; }
  }
</style>
</head>
<body>
<div class="wrapper">

  <header>
    <p class="eyebrow">Resume</p>
    <h1>Jim <em>Bui</em></h1>
    <p class="subtitle">Senior Cloud &amp; Systems Engineer · DoD / AWS GovCloud · TS/SCI · 15+ years in classified &amp; unclassified environments</p>
    <div class="contact-row">
      <span>Fairfax, VA</span>
      <a href="tel:5713311487">571-331-1487</a>
      <a href="mailto:buijim@gmail.com">buijim@gmail.com</a>
      <a href="https://linkedin.com/in/jim-bui" target="_blank">linkedin.com/in/jim-bui</a>
      <span class="clearance-badge">Active TS/SCI</span>
    </div>
  </header>

  <!-- Certifications -->
  <section>
    <p class="section-label">Certifications</p>
    <div class="cert-grid">
      <div class="cert-card">
        <div class="cert-name">Solutions Architect – Associate</div>
        <div class="cert-issuer">AWS Certified</div>
      </div>
      <div class="cert-card">
        <div class="cert-name">Developer – Associate</div>
        <div class="cert-issuer">AWS Certified</div>
      </div>
      <div class="cert-card">
        <div class="cert-name">AI Practitioner</div>
        <div class="cert-issuer">AWS Certified</div>
      </div>
      <div class="cert-card">
        <div class="cert-name">Security+</div>
        <div class="cert-issuer">CompTIA</div>
      </div>
    </div>
  </section>

  <!-- Experience -->
  <section>
    <p class="section-label">Experience</p>

    <div class="job">
      <div class="job-header">
        <div class="job-title">Senior Cloud Systems Engineer</div>
        <div class="job-dates">Dec 2021 – Sep 2025</div>
      </div>
      <div class="job-company">BigBear.ai</div>
      <ul>
        <li>Migrated DoD mission web application from legacy on-prem to <span class="tag">AWS GovCloud IL5/IL6</span> environments.</li>
        <li>Architected full-stack cloud infrastructure across 6 security domains and 50+ <span class="tag">EC2</span> instances for mission-critical apps.</li>
        <li>Engineered and maintained <span class="tag">EC2</span>, <span class="tag">RDS</span>, <span class="tag">S3</span>, <span class="tag">VPC</span>, and NLB services.</li>
        <li>Led system hardening and DISA STIG implementation for Windows &amp; RHEL Linux, clearing recurring ACAS vulnerability scans.</li>
        <li>Developed Bash and PowerShell automation scripts to streamline deployments and reduce configuration drift.</li>
        <li>Implemented centralized logging via <span class="tag">CloudWatch</span> and <span class="tag">CloudTrail</span> for cybersecurity monitoring and compliance.</li>
        <li>Administered PKI certificates for secure server and domain communications.</li>
        <li>Maintained Active Directory domain controllers and Group Policy management.</li>
        <li>Built DevOps <span class="tag">CodePipeline</span> infrastructure using <span class="tag">Docker</span>, <span class="tag">GitHub</span>, CodeBuild, and CodeDeploy for container environment upgrade R&amp;D.</li>
        <li>Produced architecture diagrams, system documentation, and technical artifacts for change control.</li>
      </ul>
    </div>

    <div class="job">
      <div class="job-header">
        <div class="job-title">Senior Systems Engineer</div>
        <div class="job-dates">Sep 2020 – Dec 2021</div>
      </div>
      <div class="job-company">S2 Analytical Solutions · NGA Support</div>
      <ul>
        <li>Supported NGA enterprise IT modernization toward service-centric architecture with containerization, virtualization, cloud, and edge computing.</li>
        <li>Contributed to architecture development using MBSE methodologies and Cameo System Modeler.</li>
        <li>Translated mission and customer requirements into technical solutions for government stakeholders.</li>
        <li>Supported system integration, technical planning, and risk management efforts.</li>
        <li>Developed system requirements documentation to support architecture decisions and program milestones.</li>
      </ul>
    </div>

    <div class="job">
      <div class="job-header">
        <div class="job-title">Systems Engineer / Systems Administrator</div>
        <div class="job-dates">Jul 2009 – Sep 2020</div>
      </div>
      <div class="job-company">Peraton · DoD Support</div>
      <ul>
        <li>Designed, deployed, integrated, and sustained data center compute and storage systems for DoD customers.</li>
        <li>Installed and configured physical and virtual server environments in classified and unclassified facilities.</li>
        <li>Performed on-site deployments at multiple DoD base locations including hardware installation and system configuration.</li>
        <li>Built, patched, upgraded, and troubleshot physical and virtual <span class="tag">Windows Server</span> environments.</li>
        <li>Collaborated with network, server, and directory services teams to resolve infrastructure issues.</li>
        <li>Developed and maintained technical documentation, maintenance procedures, and contingency plans.</li>
      </ul>
    </div>
  </section>

  <!-- Education -->
  <section>
    <p class="section-label">Education</p>
    <div class="edu-card">
      <div class="edu-icon">🎓</div>
      <div>
        <div class="edu-degree">Bachelor of Science in Information Systems</div>
        <div class="edu-school">George Mason University</div>
      </div>
    </div>
  </section>

  <footer>
    Deployed via AWS CodePipeline · Docker · App Runner
  </footer>

</div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
});

server.listen(8080, () => {
  console.log('Server running on port 8080');
});