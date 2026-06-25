# Project Instructions: Modern Software Engineer Portfolio

## 1. Overview & Objective
[cite_start]To build a premium, highly interactive, responsive, and visually stunning single-page portfolio website for **Dilhan Pathum** (Associate Software Engineer)[cite: 1, 2]. [cite_start]The site must deliver an exceptional user experience (UX) that highlights engineering expertise, technical skills, and academic achievements[cite: 11, 15, 68].

---

## 2. Visual & Branding Guidelines

### Color Palette (Modern Dark & Cyber Minimalist)
* **Primary Background:** Deep Slate / Charcoal (`#0B0F19` or `#0F172A`)
* **Secondary Background (Cards/Sections):** Sleek Dark (`#1E293B`)
* **Accent / Highlight Colors:** Dynamic Neon Cyan (`#06B6D4`) or Emerald Green (`#10B981`) for interactive states, borders, and glowing badges.
* **Text Colors:** Pure White (`#FFFFFF`) for main headings, Muted Gray (`#94A3B8`) for body prose.

### Typography
* **Headings:** Sans-serif bold fonts like *Inter* or *Poppins*.
* **Monospace Elements (Code text/Badges):** *Fira Code* or *JetBrains Mono*.

---

## 3. Section-by-Section Requirements

### A. Navigation Bar (Sticky / Glassmorphism)
* **Layout:** Fixed top navigation with a blur effect (`backdrop-blur-md bg-opacity-70`).
* [cite_start]**Elements:** Logo/Name (`DILHAN PATHUM`) on the left[cite: 1]; Quick links (Home, Experience, Skills, Projects, Education, Contact) on the right.
* **Mobile view:** Fully responsive hamburger menu.

### B. Hero Section (The Hook)
* [cite_start]**Title:** "Hi, I'm Dilhan Pathum" [cite: 1]
* **Sub-title/Typewriter Effect:** Rotating roles: `Associate Software Engineer` | `Java Backend Developer` | [cite_start]`Spring Boot Specialist`[cite: 2, 3].
* [cite_start]**Tagline:** "First Class Honours Graduate in Computer Science and Technology. I engineer high-performance distributed systems, scalable microservices, and secure enterprise applications." [cite: 11, 12, 14]
* **Call-to-Action (CTA):** * Primary Button: "View Work" (Smooth scroll to Projects)
    * Secondary Button: "Download CV" (Link to PDF)
* [cite_start]**Visual Assets:** Glowing social links (GitHub, LinkedIn) placed strategically[cite: 6, 9].

### C. Technical Skills & Tools Section
* Organize skills into clean grid layouts using **Lucide Icons** or **FontAwesome** for visual appeal.
* [cite_start]**Categories & Tech Stack Badges[cite: 22, 23, 24, 25, 26, 27, 28, 29]:**
    * [cite_start]*Backend Frameworks:* Java, Spring Boot, Node.js, Express.js, Django REST [cite: 22, 23]
    * [cite_start]*Databases & Caching:* PostgreSQL, MongoDB, MySQL [cite: 25]
    * [cite_start]*Messaging & Cloud:* RabbitMQ, Azure Service Bus, AWS, Docker [cite: 26, 27]
    * [cite_start]*Security & Architecture:* Keycloak, JWT, Microservices, Event-Driven Architecture [cite: 26, 29]
    * [cite_start]*Frontend & Libraries:* React.js, Next.js, Tailwind CSS, Three.js [cite: 23, 24]

### D. Professional Experience Timeline
A vertical interactive timeline mapping the professional journey:
1.  [cite_start]**Associate Software Engineer** at **INTTEQ (Pvt) Ltd** *(Oct 2025 - Present)* [cite: 32, 33, 34]
    * [cite_start]Bullet points detailing microservices engineering, reusable shared library development for RabbitMQ/Azure Service Bus, Universal Storage Connector Library, and Keycloak integrations[cite: 37, 39, 40, 41].
2.  [cite_start]**Backend Developer Intern** at **INTTEQ (Pvt) Ltd** *(Apr 2025 - Oct 2025)* [cite: 43, 44, 45]
    * [cite_start]Bullet points covering UK-based LMS development, asynchronous queue management, and MongoDB performance optimizations[cite: 46, 48, 49].

### E. Selected Projects Gallery
Grid layout featuring interactive "cards" with hover animations (scale-up, accent border glow), featuring:
1.  [cite_start]**Fund Manager Reconciliation Service:** Highlight Spring Boot, PostgreSQL, Spring AOP, and AI LLM API chat integration[cite: 52, 53, 56].
2.  [cite_start]**Blind and Curtain Management System:** Highlight PostgreSQL and Keycloak-based RBAC[cite: 58, 59, 61, 62].
3.  [cite_start]**Learning Institution Resource Coordination Platform (Nuwana):** Highlight React, Spring Boot, Three.js 3D environment, and real-time updates[cite: 63, 64, 67].

### F. Research & Academic Achievements
* [cite_start]**Research Publication:** Showcase the paper: *“Enhancing Road Safety in Sri Lanka's Upland Areas: A Predictive Model Using Geographically Weighted Regression”* (Accepted at ICMA 2026)[cite: 82, 84].
* [cite_start]**Hackathons:** List achievements like *Uva Xtreme 1.1*, *Eng-Hack Coding Competition*, and *Uva Xtreme Programming Competition*[cite: 89, 90].

### G. Education Section
* **B.Sc. (Hons) [cite_start]in Computer Science and Technology** - Uva Wellassa University of Sri Lanka *(GPA: 3.71/4.00 - First Class Honours)*[cite: 69, 72, 73, 74].
* Include Diplomas in IT and English from ESOFT Metro Campus[cite: 75, 77, 78, 80].

### H. "Get in Touch" Contact Section
* [cite_start]**Left Column:** Contact details with icons (Email: `dilhan.jayasiri@gmail.com`, Phone: `+94 70 247 1458`, Location: `Gampaha, Sri Lanka`)[cite: 4, 5, 8].
* **Right Column:** A fully functional, clean Contact Form.
    * Fields: Name, Email, Subject, Message.
    * Integration: Use an API service (e.g., EmailJS or Web3Forms) to trigger an email straight to your inbox without needing a custom node backend.

---

## 4. Technical Requirements & Architecture

### Stack Selection
* **HTML5 & JavaScript (ES6+):** Component-driven markup structure.
* **CSS Framework:** **Tailwind CSS** (via CDN or Build step) for fast, responsive utility styling.
* **Animations:** Use **AOS (Animate On Scroll)** or **Framer Motion** equivalents for subtle fade-ins, and standard Tailwind transitions (`transition-all duration-300`) for interactive hover states.
* **Icons:** Use **Lucide Icons** SVG kit for uniform, lightweight rendering.

### Performance & Quality Standards
* **Single-Page Application Structure:** Smooth scrolling configured on the HTML root element (`scroll-smooth`).
* **Responsive Engine:** Strict Mobile-First approach. Layout switches dynamically between mobile flex-columns and desktop multi-columns (`grid-cols-1 md:grid-cols-3`).
* **Accessibility:** Proper semantic HTML (`<section>`, `<nav>`, `<header>`, `<footer>`).