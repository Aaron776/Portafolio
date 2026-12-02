(function () {
  "use strict";

  const dict = {
    es: {
      a11y: {
        skip: "Saltar al contenido",
        systems: "Sistemas exhibidos",
        stats: "Indicadores"
      },
      nav: { inicio: "Inicio", sobre: "Sobre Mí", exp: "Experiencia", formacion: "Formación", proyectos: "Proyectos", hab: "Habilidades", contacto: "Contacto" },
      hero: {
        h1Pre: "Hola, soy",
        h1Accent: "Aaron Ortiz",
        sub: "Desarrollador de Software especializado en construir soluciones digitales modernas y eficientes",
        btnPro: "Ver Proyectos",
        btnCon: "Conectar",
        btnCv: "Descargar CV",
        chip: "10 SISTEMAS · 4 DESTACADOS",
        tag: "AARON ORTIZ",
        sys: "SISTEMAS",
        rev: "REV 2026"
      },
      ledger: [
        ["3", "AÑOS DE EXPERIENCIA"],
        ["10+", "SISTEMAS DESARROLLADOS"],
        ["4", "PROYECTOS DESTACADOS"]
      ],
      about: {
        plate: "Sobre Mí",
        title: "Más que código, <span class=accent>soluciones</span>",
        p1: "Soy un desarrollador de software con enfoque en crear aplicaciones web robustas, escalables y con excelente experiencia de usuario.",
        p2: "Especializado en el desarrollo full-stack con <strong>PHP, Laravel, PostgreSQL, MySQL, JavaScript</strong> y tecnologías modernas. Me apasiona transformar ideas complejas en soluciones simples y funcionales.",
        p3: "He desarrollado 10 sistemas de gestión combinando código limpio, arquitectura escalable y diseño centrado en el usuario. Siempre en búsqueda de nuevos desafíos para seguir aprendiendo.",
        s1k: "+ SISTEMAS",
        s1n: "10",
        s1l: "DESARROLLADOS",
        s2k: "+ EXPERIENCIA",
        s2n: "3",
        s2l: "AÑOS"
      },
      exp: {
        plate: "Mi Experiencia",
        title: "Trayectoria <span class=accent>profesional</span>",
        sub: "Desarrollo de soluciones empresariales y sistemas a medida",
        p1t: "Desarrollador de Software",
        p1c: "Freelance / Proyectos Independientes",
        p1p: "2022 - Presente",
        p1i: [
          "Desarrollo de sistemas de gestión empresarial (carnicería, veterinaria, taller mecánico, parqueadero)",
          "Implementación de aplicaciones web con PHP, Laravel y bases de datos relacionales",
          "Creación de APIs RESTful y sistemas con autenticación y roles de usuario",
          "Optimización de consultas SQL y diseño de bases de datos"
        ],
        p2t: "Desarrollador Web",
        p2c: "Proyectos Académicos y Personales",
        p2p: "2020 - 2022",
        p2i: [
          "Desarrollo frontend con HTML5, CSS3, JavaScript y Bootstrap",
          "Integración con bases de datos MySQL y PostgreSQL",
          "Aplicación de buenas prácticas de código y diseño responsivo"
        ],
        btn: "Ver Todos los Proyectos"
      },
      edu: {
        plate: "Mi Formación",
        title: "Estudios y <span class=accent>certificaciones</span>",
        sub: "Base académica y credenciales que respaldan mi perfil técnico",
        d1t: "Ingeniero en Software",
        d1c: "Universidad Iberoamericana del Ecuador",
        d1p: "2019 – 2023",
        d2t: "Bachillerato General Unificado",
        d2c: "Educación secundaria",
        d2p: "2013 – 2017",
        certsTitle: "Certificaciones",
        certs: [
          "Cisco Networking Academy · Introducción a la Ciberseguridad",
          "Cisco Networking Academy · Administración de Amenazas Cibernéticas",
          "Cisco Networking Academy · Internet de las Cosas y Transformación Digital",
          "IBM Cloud Essentials V3",
          "Cloud Computing",
          "Desarrollo de Apps Móviles"
        ]
      },
      proj: {
        plate: "Mis Proyectos",
        title: "Proyectos <span class=accent>destacados</span>",
        sub: "Sistemas reales desarrollados para resolver necesidades empresariales",
        sys: "SISTEMA",
        btn: "Ver Repositorio",
        priv: "Repositorio privado",
        more: "Ver Más Proyectos"
      },
      skills: {
        plate: "Mis Habilidades",
        title: "Stack <span class=accent>tecnológico</span>",
        sub: "Herramientas y tecnologías que utilizo para desarrollar soluciones",
        ribbon: "Cinta de stack tecnológico",
        c1: "Backend",
        c2: "Frontend",
        c3: "Base de Datos",
        c4: "Diseño & UX",
        c5: "Herramientas & Otros",
        aiHead: "Inteligencia Artificial & Automatización",
        aiSub: "Integración de IA para potenciar soluciones",
        ai: [
          ["01", "Integración de IA", "Uso de APIs de IA para automatizar procesos"],
          ["02", "Chatbots", "Desarrollo de asistentes inteligentes"],
          ["03", "Automatización", "Flujos inteligentes con IA"]
        ],
        pTitle: "Dominio Tecnológico"
      },
      contact: {
        plate: "Contáctame",
        title: "Trabajemos <span class=accent>juntos</span>",
        sub: "¿Tienes un proyecto en mente? ¡Hablemos!",
        info: "Información de Contacto",
        email: "Email",
        phone: "Teléfono",
        loc: "Ubicación",
        locv: "Quito, Ecuador",
        social: "Sígueme",
        form: "Envíame un Mensaje",
        lName: "Nombre completo *",
        lEmail: "Email *",
        lSub: "Asunto *",
        lMsg: "Mensaje *",
        btn: "Enviar Mensaje"
      },
      footer: {
        desc: "Desarrollador de software especializado en soluciones modernas con PHP, Laravel, PostgreSQL, MySQL, JavaScript y más.",
        nav: "Navegación",
        social: "Redes Sociales",
        copy: "Aaron Ortiz. Desarrollado con ❤️ y mucho código.",
        tag: "CIERRE DE ATLAS"
      },
      catalog: {
        plate: "Catálogo de Proyectos",
        title: "Todos mis <span class=accent>Proyectos</span>",
        sub: "Explora el catálogo completo de sistemas y aplicaciones desarrolladas",
        search: "Buscar por nombre, tecnología o descripción...",
        clear: "Limpiar búsqueda",
        count: "proyecto(s) encontrado(s)",
        noneT: "No se encontraron proyectos",
        noneP: "Intenta con otro término de búsqueda",
        back: "Volver al Inicio"
      }
    },
    en: {
      a11y: {
        skip: "Skip to content",
        systems: "Featured systems",
        stats: "Highlights"
      },
      nav: { inicio: "Home", sobre: "About", exp: "Experience", formacion: "Education", proyectos: "Projects", hab: "Skills", contacto: "Contact" },
      hero: {
        h1Pre: "Hi, I'm",
        h1Accent: "Aaron Ortiz",
        sub: "Software Developer focused on building modern, efficient digital solutions",
        btnPro: "View Projects",
        btnCon: "Get in Touch",
        btnCv: "Download CV",
        chip: "10 SYSTEMS · 4 FEATURED",
        tag: "AARON ORTIZ",
        sys: "SYSTEMS",
        rev: "REV 2026"
      },
      ledger: [
        ["3", "YEARS OF EXPERIENCE"],
        ["10+", "SYSTEMS DEVELOPED"],
        ["4", "FEATURED PROJECTS"]
      ],
      about: {
        plate: "About Me",
        title: "More than code, <span class=accent>solutions</span>",
        p1: "I'm a software developer focused on building robust, scalable web applications with great user experience.",
        p2: "Specialized in full-stack development with <strong>PHP, Laravel, PostgreSQL, MySQL, JavaScript</strong> and modern technologies. I love turning complex ideas into simple, functional solutions.",
        p3: "I have built 10 management systems combining clean code, scalable architecture and user-centered design. Always looking for new challenges to keep learning.",
        s1k: "+ SYSTEMS",
        s1n: "10",
        s1l: "DEVELOPED",
        s2k: "+ EXPERIENCE",
        s2n: "3",
        s2l: "YEARS"
      },
      exp: {
        plate: "My Experience",
        title: "Professional <span class=accent>journey</span>",
        sub: "Building enterprise solutions and custom systems",
        p1t: "Software Developer",
        p1c: "Freelance / Independent Projects",
        p1p: "2022 - Present",
        p1i: [
          "Built business management systems (butchery, veterinary, auto shop, parking lot)",
          "Developed web apps with PHP, Laravel and relational databases",
          "Created RESTful APIs with auth and role-based access",
          "Optimized SQL queries and database design"
        ],
        p2t: "Web Developer",
        p2c: "Academic & Personal Projects",
        p2p: "2020 - 2022",
        p2i: [
          "Frontend with HTML5, CSS3, JavaScript and Bootstrap",
          "Integrated MySQL and PostgreSQL databases",
          "Applied clean code practices and responsive design"
        ],
        btn: "View All Projects"
      },
      edu: {
        plate: "My Education",
        title: "Studies and <span class=accent>certifications</span>",
        sub: "Academic background and credentials that support my technical profile",
        d1t: "Software Engineer",
        d1c: "Universidad Iberoamericana del Ecuador",
        d1p: "2019 – 2023",
        d2t: "General Unified Baccalaureate",
        d2c: "Secondary education",
        d2p: "2013 – 2017",
        certsTitle: "Certifications",
        certs: [
          "Cisco Networking Academy · Introduction to Cybersecurity",
          "Cisco Networking Academy · Cyber Threat Management",
          "Cisco Networking Academy · Internet of Things and Digital Transformation",
          "IBM Cloud Essentials V3",
          "Cloud Computing",
          "Mobile App Development"
        ]
      },
      proj: {
        plate: "My Projects",
        title: "Featured <span class=accent>projects</span>",
        sub: "Real systems built to solve business needs",
        sys: "SYSTEM",
        btn: "View Repository",
        priv: "Private repository",
        more: "View More Projects"
      },
      skills: {
        plate: "My Skills",
        title: "Tech <span class=accent>stack</span>",
        sub: "Tools and technologies I use to build solutions",
        ribbon: "Technology stack ribbon",
        c1: "Backend",
        c2: "Frontend",
        c3: "Database",
        c4: "Design & UX",
        c5: "Tools & Others",
        aiHead: "AI & Automation",
        aiSub: "Leveraging AI to power smarter solutions",
        ai: [
          ["01", "AI Integration", "Using AI APIs to automate workflows"],
          ["02", "Chatbots", "Building intelligent assistants"],
          ["03", "Automation", "Smart flows with AI"]
        ],
        pTitle: "Proficiency"
      },
      contact: {
        plate: "Contact Me",
        title: "Let's work <span class=accent>together</span>",
        sub: "Got a project in mind? Let's talk!",
        info: "Contact Information",
        email: "Email",
        phone: "Phone",
        loc: "Location",
        locv: "Quito, Ecuador",
        social: "Follow me",
        form: "Send me a Message",
        lName: "Full name *",
        lEmail: "Email *",
        lSub: "Subject *",
        lMsg: "Message *",
        btn: "Send Message"
      },
      footer: {
        desc: "Software developer specialized in modern solutions with PHP, Laravel, PostgreSQL, MySQL, JavaScript and more.",
        nav: "Navigation",
        social: "Social",
        copy: "Aaron Ortiz. Built with ❤️ and lots of code.",
        tag: "CLOSING ATLAS"
      },
      catalog: {
        plate: "Project Catalog",
        title: "All my <span class=accent>Projects</span>",
        sub: "Browse the full catalog of systems and apps I've built",
        search: "Search by name, tech or description...",
        clear: "Clear search",
        count: "project(s) found",
        noneT: "No projects found",
        noneP: "Try another search term",
        back: "Back to Home"
      }
    }
  };

  // Repository names identify cards consistently across both pages.
  const projectEnglish = {
    Sistema_Gestion_Carniceria: [
      "Butcher Shop Management System",
      "Comprehensive MVC-based system for managing sales, inventory and users in a butcher shop."
    ],
    Sistema_Gestion_Veterinaria: [
      "Veterinary Clinic Management System",
      "Veterinary clinic platform with appointments, medical records, billing and PDF reports."
    ],
    Sistema_Gestion_Parqueadero: [
      "Parking Management System",
      "Vehicle entry and exit tracking, dynamic rates by vehicle type and operational reports."
    ],
    Sistema_Gestion_Taller_Mecanico: [
      "Auto Repair Shop Management System",
      "Work order management, status tracking, user roles and PDF and Excel report generation."
    ],
    Sistemas_Gestion_Penintenciaria: [
      "Prison Management Web System",
      "Prison management web system with role-based access control, audit logging and security (CSRF protection, validation and prepared queries) to manage inmates, visits, conduct records and medical records."
    ],
    Sistema_Gestion_Gimnasio: [
      "Gym Management Web System",
      "Gym management web system with Administrator, Trainer and Member roles, membership and payment management, attendance tracking, classes and PDF receipt/report generation using DomPDF."
    ],
    "Sistema-Agendar-Turnos": [
      "Medical Appointment System",
      "Application for scheduling and managing appointments at a medical center, improving patient care and reducing waiting times."
    ],
    Sistema_Gestion_Incidentes_Educativos: [
      "School Incident Management",
      "System for recording, managing and tracking incidents at educational institutions, with detailed reports."
    ],
    Sistema_Asistencias: [
      "Attendance Management System",
      "Platform for tracking staff or student attendance, with automated reports and statistics."
    ],
    Sistemas_Reservas_Peluqueria: [
      "Hair Salon Appointment System",
      "Application for booking appointments at a beauty salon, with schedule management and notifications."
    ]
  };
  const originalProjects = new WeakMap();
  function translateProjects(lang) {
    document.querySelectorAll(".project-card").forEach(card => {
      const title = card.querySelector(".project-title");
      const description = card.querySelector(".project-description");
      const link = card.querySelector(".repo-btn");
      if (!title || !description || !link) return;
      const slug = card.dataset.slug || (link.href ? new URL(link.href).pathname.split("/").filter(Boolean).pop().replace(/\.git$/, "") : "");
      if (!slug) return;
      const translation = projectEnglish[slug];
      if (!translation) return;
      const image = card.querySelector("img");
      if (!originalProjects.has(card)) originalProjects.set(card, {
        title: title.textContent, description: description.textContent, alt: image?.getAttribute("alt")
      });
      const original = originalProjects.get(card);
      title.textContent = lang === "en" ? translation[0] : original.title;
      description.textContent = lang === "en" ? translation[1] : original.description;
      if (image && original.alt !== null) image.alt = lang === "en" ? translation[0] : original.alt;
    });
  }

  function applyLang(lang) {
    const t = dict[lang] || dict.es;
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);

    document.querySelectorAll(".lang-toggle").forEach((btn) => {
      btn.classList.toggle("is-en", lang === "en");
      btn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    });

    const set = (sel, val, html) => {
      const el = document.querySelector(sel);
      if (el) html ? (el.innerHTML = val) : (el.textContent = val);
    };
    const setAll = (sel, val, html) => {
      document.querySelectorAll(sel).forEach((el) => (html ? (el.innerHTML = val) : (el.textContent = val)));
    };

    set(".skip-link", t.a11y.skip);
    const heroStage = document.getElementById("hero-stage");
    if (heroStage) heroStage.setAttribute("aria-label", t.a11y.systems);
    const heroLedger = document.querySelector(".hero-ledger");
    if (heroLedger) heroLedger.setAttribute("aria-label", t.a11y.stats);

    setAll(".nav-menu .nav-link[href='#inicio'], .nav-menu .nav-link[href='index.html#inicio']", t.nav.inicio);
    setAll(".nav-menu .nav-link[href='#sobre-mi'], .nav-menu .nav-link[href='index.html#sobre-mi']", t.nav.sobre);
    setAll(".nav-menu .nav-link[href='#experiencia'], .nav-menu .nav-link[href='index.html#experiencia']", t.nav.exp);
    setAll(".nav-menu .nav-link[href='#formacion'], .nav-menu .nav-link[href='index.html#formacion']", t.nav.formacion);
    setAll(".nav-menu .nav-link[href='#proyectos'], .nav-menu .nav-link[href='index.html#proyectos']", t.nav.proyectos);
    setAll(".nav-menu .nav-link[href='#habilidades'], .nav-menu .nav-link[href='index.html#habilidades']", t.nav.hab);
    setAll(".nav-contact-btn", t.nav.contacto);

    setAll(".footer-links a[href='#inicio'], .footer-links a[href='index.html#inicio']", t.nav.inicio);
    setAll(".footer-links a[href='#sobre-mi'], .footer-links a[href='index.html#sobre-mi']", t.nav.sobre);
    setAll(".footer-links a[href='#experiencia'], .footer-links a[href='index.html#experiencia']", t.nav.exp);
    setAll(".footer-links a[href='#formacion'], .footer-links a[href='index.html#formacion']", t.nav.formacion);
    setAll(".footer-links a[href='#proyectos'], .footer-links a[href='index.html#proyectos'], .footer-links a[href='mas_proyectos.html']", t.nav.proyectos);
    setAll(".footer-links a[href='#habilidades'], .footer-links a[href='index.html#habilidades']", t.nav.hab);
    setAll(".footer-links a[href='#contacto'], .footer-links a[href='index.html#contacto']", t.nav.contacto);

    set(".hero-title", `${t.hero.h1Pre} <span class="accent">${t.hero.h1Accent}</span>`, true);
    set(".hero-subtitle", t.hero.sub);
    set(".hero-buttons .btn-primary", `<i class="fa-solid fa-diagram-project" aria-hidden="true"></i> ${t.hero.btnPro}`, true);
    set(".hero-buttons .btn-secondary", `<i class="fa-solid fa-paper-plane" aria-hidden="true"></i> ${t.hero.btnCon}`, true);
    set(".hero-buttons .btn-cv", `<i class="fa-solid fa-file-arrow-down" aria-hidden="true"></i> ${t.hero.btnCv}`, true);
    set(".plane-chip .mono", t.hero.chip);
    set(".plane-photo .plane-tag", t.hero.tag);
    set(".plane-plate .plane-sys", t.hero.sys);
    set(".scene::after", t.hero.rev);

    const ledger = document.querySelectorAll(".ledger-item");
    ledger.forEach((item, i) => {
      if (!t.ledger[i]) return;
      const num = item.querySelector(".ledger-num");
      if (num && !num.hasAttribute("data-count")) num.textContent = t.ledger[i][0];
      const label = item.querySelector(".ledger-text");
      if (label) label.textContent = t.ledger[i][1];
    });

    set("#sobre-mi .section-header::before", t.about.plate);
    set("#sobre-mi .section-title", t.about.title, true);
    const ap = document.querySelectorAll("#sobre-mi .about-text p");
    if (ap[0]) ap[0].textContent = t.about.p1;
    if (ap[1]) ap[1].innerHTML = t.about.p2;
    if (ap[2]) ap[2].textContent = t.about.p3;
    set("#sobre-mi .stat:nth-child(1) .stat-kicker", t.about.s1k);
    const stat1 = document.querySelector("#sobre-mi .stat:nth-child(1) .stat-number");
    if (stat1 && !stat1.hasAttribute("data-count")) stat1.textContent = t.about.s1n;
    set("#sobre-mi .stat:nth-child(1) .stat-label", t.about.s1l);
    set("#sobre-mi .stat:nth-child(2) .stat-kicker", t.about.s2k);
    const stat2 = document.querySelector("#sobre-mi .stat:nth-child(2) .stat-number");
    if (stat2 && !stat2.hasAttribute("data-count")) stat2.textContent = t.about.s2n;
    set("#sobre-mi .stat:nth-child(2) .stat-label", t.about.s2l);

    set("#experiencia .section-header::before", t.exp.plate);
    set("#experiencia .section-title", t.exp.title, true);
    set("#experiencia .section-subtitle", t.exp.sub);
    set("#experience-existing-1 .experience-title", t.exp.p1t);
    set("#experience-existing-1 .company", t.exp.p1c);
    set("#experience-existing-1 .period", t.exp.p1p);
    const e1 = document.querySelectorAll("#experience-existing-1 .experience-list li");
    t.exp.p1i.forEach((v, i) => { if (e1[i]) e1[i].textContent = v; });
    set("#experience-existing-2 .experience-title", t.exp.p2t);
    set("#experience-existing-2 .company", t.exp.p2c);
    set("#experience-existing-2 .period", t.exp.p2p);
    const e2 = document.querySelectorAll("#experience-existing-2 .experience-list li");
    t.exp.p2i.forEach((v, i) => { if (e2[i]) e2[i].textContent = v; });
    const cruxbyte = lang === "en" ? {
      title: "Software Developer",
      company: "CruxByte ERP / Collaborative project",
      period: "2026 – Present",
      items: [
        "I participate in developing a modular ERP for business management.",
        "I implement and review features for sales, purchasing, inventory, finance and electronic invoicing.",
        "I collaborate on architecture decisions, per-client data separation and access controls.",
        "I test and review changes using branches, Pull Requests and CI."
      ]
    } : {
      title: "Desarrollador de Software",
      company: "CruxByte ERP / Proyecto colaborativo",
      period: "2026 – Presente",
      items: [
        "Participo en el desarrollo de un ERP modular para la gestión empresarial.",
        "Implemento y reviso funcionalidades para ventas, compras, inventario, finanzas y facturación electrónica.",
        "Colaboro en decisiones sobre arquitectura, separación de datos por cliente y controles de acceso.",
        "Realizo pruebas y revisión de cambios mediante ramas, Pull Requests y CI."
      ]
    };
    set("#experience-cruxbyte .experience-title", cruxbyte.title);
    set("#experience-cruxbyte .company", cruxbyte.company);
    set("#experience-cruxbyte .period", cruxbyte.period);
    const cruxbyteItems = document.querySelectorAll("#experience-cruxbyte .experience-list li");
    cruxbyte.items.forEach((text, i) => { if (cruxbyteItems[i]) cruxbyteItems[i].textContent = text; });
    set(".experience-button-container .btn", `<i class="fa-solid fa-briefcase" aria-hidden="true"></i> ${t.exp.btn}`, true);

    set("#formacion .section-header::before", t.edu.plate);
    set("#formacion .section-title", t.edu.title, true);
    set("#formacion .section-subtitle", t.edu.sub);
    set("#formacion .education-card:nth-of-type(1) .education-title", t.edu.d1t);
    set("#formacion .education-card:nth-of-type(1) .company", t.edu.d1c);
    set("#formacion .education-card:nth-of-type(1) .period", t.edu.d1p);
    set("#formacion .education-card:nth-of-type(2) .education-title", t.edu.d2t);
    set("#formacion .education-card:nth-of-type(2) .company", t.edu.d2c);
    set("#formacion .education-card:nth-of-type(2) .period", t.edu.d2p);
    set("#formacion .education-certs-title .education-certs-label", t.edu.certsTitle);
    const certs = document.querySelectorAll("#formacion .cert-list li");
    t.edu.certs.forEach((text, i) => { if (certs[i]) certs[i].textContent = text; });

    set("#proyectos .section-header::before", t.proj.plate);
    set("#proyectos .section-title", t.proj.title, true);
    set("#proyectos .section-subtitle", t.proj.sub);
    setAll(".project-card .project-sys", t.proj.sys);
    translateProjects(lang);
    setAll(".repo-btn-text:not([data-private-label])", t.proj.btn);
    setAll("[data-private-label]", t.proj.priv);
    set(".section-top .experience-button-container .btn, #proyectos ~ .experience-button-container .btn", `<i class="fa-solid fa-layer-group" aria-hidden="true"></i> ${t.proj.more}`, true);

    set("#habilidades .section-header::before", t.skills.plate);
    set("#habilidades .section-title", t.skills.title, true);
    set("#habilidades .section-subtitle", t.skills.sub);
    const ribbon = document.querySelector(".stack-marquee");
    if (ribbon) ribbon.setAttribute("aria-label", t.skills.ribbon);
    set("#habilidades .skill-category:nth-of-type(1) .skill-title", t.skills.c1);
    set("#habilidades .skill-category:nth-of-type(2) .skill-title", t.skills.c2);
    set("#habilidades .skill-category:nth-of-type(3) .skill-title", t.skills.c3);
    set("#habilidades .skill-category:nth-of-type(4) .skill-title", t.skills.c4);
    set("#habilidades .skill-category:nth-of-type(5) .skill-title", t.skills.c5);
    set(".skills-ai .skills-ai-heading .skill-title", t.skills.aiHead);
    set(".skills-ai .skills-ai-meta", `<span class="skills-ai-badge">AI</span><span class="skills-ai-dot"></span><span>${t.skills.aiSub}</span>`, true);
    const ai = document.querySelectorAll(".skills-ai-item");
    t.skills.ai.forEach((v, i) => {
      if (ai[i]) { set(".skills-ai-item:nth-child(" + (i+1) + ") .skills-ai-idx", v[0]); set(".skills-ai-item:nth-child(" + (i+1) + ") h4", v[1]); set(".skills-ai-item:nth-child(" + (i+1) + ") p", v[2]); }
    });
    set(".progress-title", t.skills.pTitle);

    set("#contacto .section-header::before", t.contact.plate);
    set("#contacto .section-title", t.contact.title, true);
    set("#contacto .section-subtitle", t.contact.sub);
    set("#contacto .contact-info .panel-heading", t.contact.info);
    set("#contacto .contact-item:nth-of-type(1) .contact-label", t.contact.email);
    set("#contacto .contact-item:nth-of-type(2) .contact-label", t.contact.phone);
    set("#contacto .contact-item:nth-of-type(3) .contact-label", t.contact.loc);
    set("#contacto .contact-item:nth-of-type(3) .contact-value", t.contact.locv);
    set("#contacto .social-title", t.contact.social);
    set("#contacto .contact-form .panel-heading", t.contact.form);
    set("#contacto label[for='name']", t.contact.lName);
    set("#contacto label[for='email']", t.contact.lEmail);
    set("#contacto label[for='subject']", t.contact.lSub);
    set("#contacto label[for='message']", t.contact.lMsg);
    set("#contacto #contactForm button", `<i class="fa-solid fa-paper-plane" aria-hidden="true"></i> ${t.contact.btn}`, true);

    set(".footer-title", "Aaron Ortiz");
    set(".footer-text", t.footer.desc);
    set(".footer-section:nth-of-type(2) .footer-subtitle", t.footer.nav);
    set(".footer-section:nth-of-type(3) .footer-subtitle", t.footer.social);
    set(".footer-copy", "© " + new Date().getFullYear() + " " + t.footer.copy);
    set(".footer-bottom::after", t.footer.tag);

    if (document.body.dataset.page === "catalog") {
      set("#proyectos .section-header::before", t.catalog.plate);
      set("#proyectos .section-title", t.catalog.title, true);
      set("#proyectos .section-subtitle", t.catalog.sub);
      const si = document.getElementById("searchInput");
      if (si) si.setAttribute("placeholder", t.catalog.search);
      set("#clearSearch", `<i class="fa-solid fa-xmark"></i> ${t.catalog.clear}`, true);
      set("#resultsCount", t.catalog.count);
      set("#noResults h3", t.catalog.noneT);
      set("#noResults p", t.catalog.noneP);
      if (si?.value) si.dispatchEvent(new Event("input"));
    }
    set(".footer .nav-logo-name, header .nav-logo-name", "<strong>AARON</strong> ORTIZ", true);
  }

  function initLang() {
    const existing = document.querySelectorAll(".lang-toggle");
    if (existing.length) return;
    const shell = document.querySelector(".nav-shell");
    const menu = document.getElementById("nav-menu");
    if (!shell) return;

    const btn = document.createElement("button");
    btn.className = "lang-toggle";
    btn.type = "button";
    btn.setAttribute("aria-label", "Cambiar idioma / Switch language");
    btn.innerHTML = '<span class="lang-toggle-dot"></span><span class="lang-toggle-text"></span>';

    btn.addEventListener("click", () => {
      const cur = localStorage.getItem("lang") || "es";
      applyLang(cur === "es" ? "en" : "es");
    });

    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      btn.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    });
    btn.addEventListener("mouseleave", () => { btn.style.removeProperty("--mx"); btn.style.removeProperty("--my"); });

    shell.insertBefore(btn, document.getElementById("hamburger"));
    if (menu) {
      const mbtn = btn.cloneNode(true);
      mbtn.addEventListener("click", () => {
        const cur = localStorage.getItem("lang") || "es";
        applyLang(cur === "es" ? "en" : "es");
        menu.classList.remove("active");
        document.body.classList.remove("nav-open");
        const ham = document.getElementById("hamburger");
        if (ham) { ham.classList.remove("active"); ham.setAttribute("aria-expanded", "false"); }
      });
      mbtn.addEventListener("mousemove", (e) => {
        const r = mbtn.getBoundingClientRect();
        mbtn.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
        mbtn.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
      });
      mbtn.addEventListener("mouseleave", () => { mbtn.style.removeProperty("--mx"); mbtn.style.removeProperty("--my"); });
      menu.appendChild(mbtn);
    }

    const saved = localStorage.getItem("lang") || "es";
    applyLang(saved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLang);
  } else {
    initLang();
  }
})();
