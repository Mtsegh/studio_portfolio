/* ============================================================
   SABLE STUDIO — main.js
   Shared scroll reveal + all Alpine.js component functions.
   Unused components on a given page are simply never called.
   ============================================================ */


/* ── Scroll Reveal ────────────────────────────────────────────
   Watches every .reveal element via IntersectionObserver.
   Adds .visible when the element enters the viewport.
   Unobserves after triggering so each element fires once.
──────────────────────────────────────────────────────────────── */
(function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.10 }
    );

    elements.forEach((el) => observer.observe(el));
})();


/* ============================================================
   ALPINE.JS COMPONENTS
   Register as named functions so Alpine can reference them
   via x-data="functionName()" in any page's HTML.
   ============================================================ */


/* ── Skills Section (About page) ──────────────────────────────
   Animates skill bar fills when the container scrolls into view.
   Uses a CSS custom property --target-width + .animate class.
──────────────────────────────────────────────────────────────── */
function skillsSection() {
    return {
        animated: false,

        skills: [
            { label: 'Brand Identity Design', pct: 95 },
            { label: 'Web Design & UI/UX', pct: 88 },
            { label: 'Brand Strategy', pct: 82 },
            { label: 'Visual & Print Design', pct: 90 },
            { label: 'Motion & Interaction', pct: 74 },
        ],

        tools: [
            'Figma', 'Adobe Illustrator', 'Photoshop',
            'Framer', 'Webflow', 'Notion', 'Slack',
        ],

        init() {
            const container = document.getElementById('skills-container');
            if (!container) return;

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        this.animated = true;
                        observer.disconnect();
                    }
                },
                { threshold: 0.3 }
            );

            observer.observe(container);
        },
    };
}


/* ── Stats Counter (Testimonials page) ────────────────────────
   Animates integer and decimal counts from 0 to target
   when the stats strip scrolls into view.
──────────────────────────────────────────────────────────────── */
function statsCounter() {
    return {
        counts: {
            projects: 0,
            clients: 0,
            rating: '0.0',
            repeat: 0,
        },

        targets: {
            projects: 50,
            clients: 40,
            rating: 5.0,
            repeat: 78,
        },

        init() {
            const section = document.querySelector('[x-data="statsCounter()"]');
            if (!section) return;

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (!entry.isIntersecting) return;
                    observer.disconnect();
                    this.animateCount('projects', this.targets.projects, 50);
                    this.animateCount('clients', this.targets.clients, 40);
                    this.animateCount('repeat', this.targets.repeat, 78);
                    this.animateRating();
                },
                { threshold: 0.4 }
            );

            observer.observe(section);
        },

        animateCount(key, target, steps) {
            let current = 0;
            const step = target / steps;
            const interval = setInterval(() => {
                current = Math.min(current + step, target);
                this.counts[key] = Math.floor(current);
                if (current >= target) clearInterval(interval);
            }, 20);
        },

        animateRating() {
            let val = 0;
            const interval = setInterval(() => {
                val = Math.min(val + 0.1, 5.0);
                this.counts.rating = val.toFixed(1);
                if (val >= 5.0) clearInterval(interval);
            }, 20);
        },
    };
}


/* ── Featured Carousel (Testimonials page) ────────────────────
   Simple prev/next index tracker with wrapping.
   CSS transition on .carousel-track handles the animation.
──────────────────────────────────────────────────────────────── */
function carousel() {
    return {
        active: 0,
        total: 3,

        prev() {
            this.active = (this.active - 1 + this.total) % this.total;
        },

        next() {
            this.active = (this.active + 1) % this.total;
        },
    };
}


/* ── Review Grid (Testimonials page) ──────────────────────────
   Holds all review data and a computed `filtered` getter
   that reacts to `activeTag` for instant client-side filtering.
──────────────────────────────────────────────────────────────── */
function reviewGrid() {
    const reviews = [
        {
            id: 1, stars: 5,
            quote: "From the first call, they understood our brand better than we did. The identity system they built is something we're genuinely proud to put in front of investors.",
            name: 'Layla Okonkwo',
            role: 'Co-founder, Verin Capital',
            service: 'Brand Identity',
            initials: 'LO',
            avatarBg: '#EDE3D4',
            avatarColor: '#B8976A',
        },
        {
            id: 2, stars: 5,
            quote: 'Our website conversion rate jumped 34% within the first month after launch. Clean, fast, and exactly on-brand. Couldn\'t ask for more.',
            name: 'Daniel Ferreira',
            role: 'Head of Growth, Luma Interiors',
            service: 'Web Design',
            initials: 'DF',
            avatarBg: '#E8EEE8',
            avatarColor: '#4A7A4A',
        },
        {
            id: 3, stars: 5,
            quote: "The strategy session alone was worth the entire package. They helped us articulate things about our business we'd never been able to put into words.",
            name: 'Sophie Chan',
            role: 'CEO, Crest & Crown',
            service: 'Brand Strategy',
            initials: 'SC',
            avatarBg: '#EAE8EE',
            avatarColor: '#6A5A8A',
        },
        {
            id: 4, stars: 5,
            quote: "Responsive, professional, and their eye for detail is second to none. I've recommended them to four other founders already.",
            name: 'Kofi Asante',
            role: 'Founder, Horizon Collective',
            service: 'Brand Identity',
            initials: 'KA',
            avatarBg: '#EDE3D4',
            avatarColor: '#B8976A',
        },
        {
            id: 5, stars: 5,
            quote: 'They took a scattered mess of a brand and turned it into something cohesive and premium. My clients now comment on how professional we look unprompted.',
            name: 'Maria Santos',
            role: 'Director, Ember & Oak',
            service: 'Visual Design',
            initials: 'MS',
            avatarBg: '#E8EEE8',
            avatarColor: '#4A7A4A',
        },
        {
            id: 6, stars: 5,
            quote: "We were skeptical of a remote studio but the communication was so clear and the process so structured, we barely noticed. Would work with them again in a heartbeat.",
            name: 'Raj Pillai',
            role: 'CTO, Soleil Labs',
            service: 'Web Design',
            initials: 'RP',
            avatarBg: '#EAE8EE',
            avatarColor: '#6A5A8A',
        },
        {
            id: 7, stars: 5,
            quote: 'The Growth package delivered everything it promised and then some. Timeline was clear, revisions were painless, and the final assets are beautiful.',
            name: 'Clara Webb',
            role: 'Marketing Lead, Norde Agency',
            service: 'Brand Identity',
            initials: 'CW',
            avatarBg: '#EDE3D4',
            avatarColor: '#B8976A',
        },
        {
            id: 8, stars: 5,
            quote: 'Our pitch deck redesign helped us close a £400k seed round. The investors commented on how polished and credible everything looked.',
            name: 'Emeka Diallo',
            role: 'Founder, Verin Capital',
            service: 'Visual Design',
            initials: 'ED',
            avatarBg: '#E8EEE8',
            avatarColor: '#4A7A4A',
        },
        {
            id: 9, stars: 5,
            quote: "Small studio energy with agency-level output. They treat your business like it's their own, which makes all the difference.",
            name: 'Hannah Moore',
            role: 'Owner, Luma Interiors',
            service: 'Brand Strategy',
            initials: 'HM',
            avatarBg: '#EAE8EE',
            avatarColor: '#6A5A8A',
        },
    ];

    return {
        reviews,
        activeTag: 'All',
        tags: ['All', 'Brand Identity', 'Web Design', 'Visual Design', 'Brand Strategy'],

        get filtered() {
            if (this.activeTag === 'All') return this.reviews;
            return this.reviews.filter((r) => r.service === this.activeTag);
        },
    };
}


/* ── Contact Form (Contact page) ──────────────────────────────
   3-step multi-stage form with field validation, step gating,
   and a simulated (or real Netlify) submit flow.
──────────────────────────────────────────────────────────────── */
function contactForm() {
    return {
        step: 0,
        submitting: false,
        steps: ['About You', 'Your Project', 'Review'],

        form: {
            name: '',
            email: '',
            company: '',
            source: '',
            services: [],
            budget: '',
            timeline: '',
            message: '',
        },

        errors: {
            name: '',
            email: '',
            services: '',
            message: '',
        },

        services: [
            { value: 'Brand Identity', label: 'Brand Identity' },
            { value: 'Web Design', label: 'Web Design' },
            { value: 'Visual Design', label: 'Visual Design' },
            { value: 'Brand Strategy', label: 'Brand Strategy' },
        ],

        budgets: ['Under $1k', '$1k – $2.5k', '$2.5k – $5k', '$5k – $10k', '$10k+'],

        validate(field) {
            const v = this.form[field];
            switch (field) {
                case 'name':
                    this.errors.name = v.trim().length < 2
                        ? 'Please enter your full name.'
                        : '';
                    break;
                case 'email':
                    this.errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
                        ? ''
                        : 'Please enter a valid email address.';
                    break;
                case 'services':
                    this.errors.services = this.form.services.length === 0
                        ? 'Please select at least one service.'
                        : '';
                    break;
                case 'message':
                    this.errors.message = v.trim().length < 20
                        ? 'Please tell us a bit more (at least 20 characters).'
                        : '';
                    break;
            }
        },

        validateStep(stepIndex) {
            if (stepIndex === 0) {
                this.validate('name');
                this.validate('email');
                return (
                    !this.errors.name &&
                    !this.errors.email &&
                    this.form.name.trim() &&
                    this.form.email.trim()
                );
            }
            if (stepIndex === 1) {
                this.validate('services');
                this.validate('message');
                return (
                    !this.errors.services &&
                    !this.errors.message &&
                    this.form.services.length > 0 &&
                    this.form.message.trim().length >= 20
                );
            }
            return true;
        },

        nextStep(current) {
            if (this.validateStep(current)) this.step = current + 1;
        },

        submit() {
            this.submitting = true;

            /* ── Netlify form POST ────────────────────────────────────
               Uncomment and replace the setTimeout below when deployed:
      
               const body = new URLSearchParams({
                 'form-name': 'contact',
                 ...this.form,
                 services: this.form.services.join(', '),
               });
      
               fetch('/', { method: 'POST', body })
                 .then(() => { this.submitting = false; this.step = 3; })
                 .catch(() => { this.submitting = false; alert('Something went wrong. Please try again.'); });
            ─────────────────────────────────────────────────────────── */

            setTimeout(() => {
                this.submitting = false;
                this.step = 3;
            }, 1800);
        },
    };
}