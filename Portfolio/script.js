// Translation Data
const translations = {
    en: {
        'nav-home': 'Home',
        'nav-about': 'About',
        'nav-projects': 'Projects',
        'nav-contact': 'Contact',
        'hero-title': 'Hello, I\'m សុខចន្ទ',
        'hero-subtitle': 'Mobile Full-Stack Developer | Crafting Seamless Web & Mobile Experiences',
        'hero-cta': 'Explore My Work',
        'about-title': 'About Me',
        'about-text': 'I\'m a passionate mobile full-stack developer specializing in responsive web and mobile apps. I excel in HTML, CSS, JavaScript, React Native, and Node.js, delivering user-friendly and performant solutions.',
        'skill-html': 'HTML5',
        'skill-css': 'CSS3',
        'skill-js': 'JavaScript',
        'skill-react': 'React Native',
        'skill-node': 'Node.js',
        'projects-title': 'My Projects',
        'project1-title': 'Project One',
        'project1-desc': 'A responsive e-commerce mobile app with stunning CSS animations.',
        'project2-title': 'Project Two',
        'project2-desc': 'A real-time task manager app using JavaScript and WebSocket.',
        'project3-title': 'Project Three',
        'project3-desc': 'A semantic HTML mobile portfolio with modern design.',
        'project-view': 'View Project',
        'contact-title': 'Get in Touch',
        'contact-text': 'Let\'s collaborate on your next mobile or web project!',
        'form-name': 'Your Name',
        'form-email': 'Your Email',
        'form-message': 'Your Message',
        'form-submit': 'Send Message',
        'footer-text': '© 2025 [Your Name]. Crafted with passion. All Rights Reserved.',
        'social-github': 'GitHub',
        'social-linkedin': 'LinkedIn',
        'social-twitter': 'Twitter'
    },
    km: {
        'nav-home': 'ទំព័រដើម',
        'nav-about': 'អំពីខ្ញុំ',
        'nav-projects': 'គម្រោង',
        'nav-contact': 'ទំនាក់ទំនង',
        'hero-title': 'សួស្តី ខ្ញុំឈ្មោះ សុខចន្ទ',
        'hero-subtitle': 'អ្នកអភិវឌ្ឍន៍ Full-Stack សម្រាប់ទូរស័ព្ទ | បង្កើតបទពិសោធន៍គេហទំព័រនិងទូរស័ព្ទដ៏រលូន',
        'hero-cta': 'ស្វែងរកការងាររបស់ខ្ញុំ',
        'about-title': 'អំពីខ្ញុំ',
        'about-text': 'ខ្ញុំជាអ្នកអភិវឌ្ឍន៍ Full-Stack សម្រាប់ទូរស័ព្ទដែលមានចំណង់ចំណូលចិត្តក្នុងការបង្កើតគេហទំព័រនិងកម្មវិធីទូរស័ព្ទដែលឆ្លើយតប។ ខ្ញុំមានជំនាញក្នុង HTML, CSS, JavaScript, React Native និង Node.js ដើម្បីផ្តល់នូវដំណោះស្រាយដែលងាយស្រួលប្រើនិងមានប្រសិទ្ធភាព។',
        'skill-html': 'HTML5',
        'skill-css': 'CSS3',
        'skill-js': 'JavaScript',
        'skill-react': 'React Native',
        'skill-node': 'Node.js',
        'projects-title': 'គម្រោងរបស់ខ្ញុំ',
        'project1-title': 'គម្រោងទីមួយ',
        'project1-desc': 'កម្មវិធីទូរស័ព្ទ e-commerce ដែលឆ្លើយតបជាមួយនឹងចលនា CSS ដ៏អស្ចារ្យ។',
        'project2-title': 'គម្រោងទីពីរ',
        'project2-desc': 'កម្មវិធីគ្រប់គ្រងកិច្ចការពេលវេលាជាក់ស្តែងដោយប្រើ JavaScript និង WebSocket។',
        'project3-title': 'គម្រោងទីបី',
        'project3-desc': 'ផលប័ត្រទូរស័ព្ទ HTML ដែលមានរចនាបទបែបទំនើប។',
        'project-view': 'មើលគម្រោង',
        'contact-title': 'ទំនាក់ទំនង',
        'contact-text': 'តោះសហការលើគម្រោងទូរស័ព្ទឬគេហទំព័របន្ទាប់របស់អ្នក!',
        'form-name': 'ឈ្មោះរបស់អ្នក',
        'form-email': 'អ៊ីមែលរបស់អ្នក',
        'form-message': 'សាររបស់អ្នក',
        'form-submit': 'ផ្ញើសារ',
        'footer-text': '© 2025 [Your Name]។ បង្កើតដោយចំណង់ចិត្ត។ រក្សាសិទ្ធិគ្រប់យ៉ាង។',
        'social-github': 'GitHub',
        'social-linkedin': 'LinkedIn',
        'social-twitter': 'Twitter'
    },
    es: {
        'nav-home': 'Inicio',
        'nav-about': 'Acerca de',
        'nav-projects': 'Proyectos',
        'nav-contact': 'Contacto',
        'hero-title': 'Hola, soy [Your Name]',
        'hero-subtitle': 'Desarrollador Full-Stack Móvil | Creando Experiencias Web y Móviles Fluidas',
        'hero-cta': 'Explora Mi Trabajo',
        'about-title': 'Acerca de Mí',
        'about-text': 'Soy un desarrollador full-stack móvil apasionado, especializado en aplicaciones web y móviles responsivas. Destaco en HTML, CSS, JavaScript, React Native y Node.js, ofreciendo soluciones amigables y de alto rendimiento.',
        'skill-html': 'HTML5',
        'skill-css': 'CSS3',
        'skill-js': 'JavaScript',
        'skill-react': 'React Native',
        'skill-node': 'Node.js',
        'projects-title': 'Mis Proyectos',
        'project1-title': 'Proyecto Uno',
        'project1-desc': 'Una aplicación móvil de comercio electrónico responsiva con animaciones CSS impresionantes.',
        'project2-title': 'Proyecto Dos',
        'project2-desc': 'Una aplicación de gestión de tareas en tiempo real usando JavaScript y WebSocket.',
        'project3-title': 'Proyecto Tres',
        'project3-desc': 'Un portafolio móvil basado en HTML semántico con diseño moderno.',
        'project-view': 'Ver Proyecto',
        'contact-title': 'Contáctame',
        'contact-text': '¡Colaboremos en tu próximo proyecto web o móvil!',
        'form-name': 'Tu Nombre',
        'form-email': 'Tu Correo',
        'form-message': 'Tu Mensaje',
        'form-submit': 'Enviar Mensaje',
        'footer-text': '© 2025 [Your Name]. Creado con pasión. Todos los derechos reservados.',
        'social-github': 'GitHub',
        'social-linkedin': 'LinkedIn',
        'social-twitter': 'Twitter'
    },
    fr: {
        'nav-home': 'Accueil',
        'nav-about': 'À propos',
        'nav-projects': 'Projets',
        'nav-contact': 'Contact',
        'hero-title': 'Bonjour, je suis [Your Name]',
        'hero-subtitle': 'Développeur Full-Stack Mobile | Création d’expériences web et mobiles fluides',
        'hero-cta': 'Découvrez mon travail',
        'about-title': 'À propos de moi',
        'about-text': 'Je suis un développeur full-stack mobile passionné, spécialisé dans les applications web et mobiles responsives. Je maîtrise HTML, CSS, JavaScript, React Native et Node.js, offrant des solutions conviviales et performantes.',
        'skill-html': 'HTML5',
        'skill-css': 'CSS3',
        'skill-js': 'JavaScript',
        'skill-react': 'React Native',
        'skill-node': 'Node.js',
        'projects-title': 'Mes Projets',
        'project1-title': 'Projet Un',
        'project1-desc': 'Une application mobile de commerce électronique responsive avec des animations CSS époustouflantes.',
        'project2-title': 'Projet Deux',
        'project2-desc': 'Une application de gestion de tâches en temps réel utilisant JavaScript et WebSocket.',
        'project3-title': 'Projet Trois',
        'project3-desc': 'Un portefeuille mobile basé sur HTML sémantique avec un design moderne.',
        'project-view': 'Voir le projet',
        'contact-title': 'Contactez-moi',
        'contact-text': 'Collaborons sur votre prochain projet web ou mobile !',
        'form-name': 'Votre Nom',
        'form-email': 'Votre Email',
        'form-message': 'Votre Message',
        'form-submit': 'Envoyer le Message',
        'footer-text': '© 2025 [Your Name]. Créé avec passion. Tous droits réservés.',
        'social-github': 'GitHub',
        'social-linkedin': 'LinkedIn',
        'social-twitter': 'Twitter'
    }
};

// Language Switcher
const languageSelector = document.getElementById('language-selector');
languageSelector.addEventListener('change', () => {
    const selectedLang = languageSelector.value;
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[selectedLang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[selectedLang][key];
            } else {
                element.textContent = translations[selectedLang][key];
            }
        }
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Contact Form Submission
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    // Simulate form submission (replace with backend logic)
    alert(`Thank you, ${name}! Your message has been sent.\nEmail: ${email}\nMessage: ${message}`);
    this.reset();
});

// Intersection Observer for Scroll Animations
const elements = document.querySelectorAll('.animate-slide-in-bottom, .animate-pop');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

elements.forEach(element => observer.observe(element));

// Add animation trigger class
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .animate-slide-in-bottom:not(.animate) { opacity: 0; transform: translateY(30px); }
        .animate-pop:not(.animate) { opacity: 0; transform: scale(0.8); }
        .animate { opacity: 1 !important; transform: none !important; }
    </style>
`);