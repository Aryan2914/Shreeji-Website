document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    /* ══════════════════════════════════════════
       1. Navbar & Optical Scroll Progress Beam
       ══════════════════════════════════════════ */
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');

    const onScroll = () => {
        const y = window.scrollY;
        navbar?.classList.toggle('scrolled', y > 36);
        if (scrollProgress) {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
            scrollProgress.style.transform = `scaleX(${ratio})`;
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ══════════════════════════════════════════
       2. Mobile Hamburger Drawer
       ══════════════════════════════════════════ */
    const hamburger = document.getElementById('hamburger');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');

    const openDrawer = () => {
        hamburger?.classList.add('open');
        hamburger?.setAttribute('aria-expanded', 'true');
        mobileDrawer?.classList.add('open');
        if (drawerOverlay) drawerOverlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
        hamburger?.classList.remove('open');
        hamburger?.setAttribute('aria-expanded', 'false');
        mobileDrawer?.classList.remove('open');
        if (drawerOverlay) drawerOverlay.style.display = 'none';
        document.body.style.overflow = '';
    };

    hamburger?.addEventListener('click', () => {
        mobileDrawer?.classList.contains('open') ? closeDrawer() : openDrawer();
    });
    drawerOverlay?.addEventListener('click', closeDrawer);
    document.querySelectorAll('.drawer-link').forEach((link) => link.addEventListener('click', closeDrawer));

    /* ══════════════════════════════════════════
       3. Smooth Anchor & Clean-Path Navigation
       ══════════════════════════════════════════ */
    const pathToSection = {
        '/services': 'services',
        '/enterprise': 'enterprise',
        '/contact': 'contact',
        '/enquiry': 'enquiry',
    };

    const scrollToTarget = (el) => {
        const offset = (navbar?.offsetHeight || 76) + 12;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    };

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const id = anchor.getAttribute('href');
            if (!id || id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                closeDrawer();
                scrollToTarget(target);
            }
        });
    });

    Object.entries(pathToSection).forEach(([path, sectionId]) => {
        document.querySelectorAll(`a[href="${path}"]`).forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const target = document.getElementById(sectionId);
                if (target) {
                    e.preventDefault();
                    closeDrawer();
                    scrollToTarget(target);
                    history.pushState(null, '', path);
                }
            });
        });
    });

    const currentPath = window.location.pathname;
    if (pathToSection[currentPath]) {
        const target = document.getElementById(pathToSection[currentPath]);
        if (target) setTimeout(() => scrollToTarget(target), 250);
    }

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const sectionToPath = {};
    Object.entries(pathToSection).forEach(([path, id]) => { sectionToPath[id] = path; });

    window.addEventListener('scroll', () => {
        let current = 'hero';
        sections.forEach((sec) => {
            if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
        });
        navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            const isActive = href === `#${current}` || href === sectionToPath[current];
            link.classList.toggle('active', isActive);
        });
    }, { passive: true });

    /* ══════════════════════════════════════════
       4. Interactive Hero Fiber-Optic Signal Canvas (60fps, Pauses Off-Screen)
       ══════════════════════════════════════════ */
    const canvas = document.getElementById('heroSignalCanvas');
    const heroEl = document.getElementById('hero');
    if (canvas && heroEl && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        let rafId = null;
        let isVisible = true;
        const mouse = { x: -999, y: -999 };
        let nodes = [];

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const rect = heroEl.getBoundingClientRect();
            canvas.width = Math.floor(rect.width * dpr);
            canvas.height = Math.floor(rect.height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = rect.width < 768 ? 18 : 34;
            nodes = Array.from({ length: count }, () => ({
                x: Math.random() * rect.width * 0.62,
                y: Math.random() * rect.height,
                vx: (Math.random() - 0.5) * 0.28,
                vy: (Math.random() - 0.5) * 0.28,
                r: 1.3 + Math.random() * 1.4,
            }));
        };

        resize();
        window.addEventListener('resize', resize, { passive: true });

        heroEl.addEventListener('pointermove', (e) => {
            const rect = heroEl.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        }, { passive: true });

        heroEl.addEventListener('pointerleave', () => {
            mouse.x = -999;
            mouse.y = -999;
        });

        const draw = () => {
            if (!isVisible) return;
            const w = heroEl.clientWidth;
            const h = heroEl.clientHeight;
            ctx.clearRect(0, 0, w, h);

            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx;
                n.y += n.vy;
                if (n.x < 0 || n.x > w * 0.68) n.vx *= -1;
                if (n.y < 0 || n.y > h) n.vy *= -1;

                // Subtle connections between nearby nodes
                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const dist = Math.hypot(n.x - m.x, n.y - m.y);
                    if (dist < 135) {
                        const alpha = (1 - dist / 135) * 0.18;
                        ctx.strokeStyle = `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.stroke();
                    }
                }

                // Cursor magnetic link
                const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
                if (md < 180) {
                    const alpha = (1 - md / 180) * 0.42;
                    ctx.strokeStyle = `rgba(45, 212, 191, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 1.2;
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }

                ctx.fillStyle = md < 180 ? 'rgba(45, 212, 191, 0.85)' : 'rgba(147, 197, 253, 0.45)';
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fill();
            }

            rafId = requestAnimationFrame(draw);
        };

        const heroVisObserver = new IntersectionObserver((entries) => {
            isVisible = entries[0].isIntersecting;
            if (isVisible && !rafId) {
                rafId = requestAnimationFrame(draw);
            } else if (!isVisible && rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }, { threshold: 0.05 });

        heroVisObserver.observe(heroEl);
        rafId = requestAnimationFrame(draw);
    }

    /* ══════════════════════════════════════════
       4b. Multi-Layer 3D Depth Parallax & Live Stock Eyebrow Hydration
       ══════════════════════════════════════════ */
    const heroDepthBack = document.getElementById('heroDepthBack');
    const heroDepthMid = document.getElementById('heroDepthMid');
    if (heroEl && heroDepthBack && heroDepthMid && !prefersReducedMotion && isFinePointer) {
        heroEl.addEventListener('pointermove', (e) => {
            const r = heroEl.getBoundingClientRect();
            const nx = ((e.clientX - r.left) / r.width) - 0.5;   // -0.5 .. +0.5
            const ny = ((e.clientY - r.top) / r.height) - 0.5;

            // Back plane shifts gently opposite cursor (deep Z)
            heroDepthBack.style.transform = `translate3d(${(-nx * 24).toFixed(1)}px, ${(-ny * 16).toFixed(1)}px, 0)`;

            // Mid hardware plane tilts + glides forward in 3D space
            heroDepthMid.style.transform = `translate3d(${(nx * 28).toFixed(1)}px, ${(ny * 18).toFixed(1)}px, 0) rotateY(${(nx * 9).toFixed(2)}deg) rotateX(${(-ny * 6).toFixed(2)}deg)`;
        }, { passive: true });

        heroEl.addEventListener('pointerleave', () => {
            heroDepthBack.style.transform = 'translate3d(0, 0, 0)';
            heroDepthMid.style.transform = 'translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)';
        });
    }

    const heroLiveCount = document.getElementById('heroLiveCount');
    if (heroLiveCount) {
        fetch('https://shreeji-shop-mu.vercel.app/api/inventory', { headers: { Accept: 'application/json' } })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (data?.synced && Array.isArray(data.items) && data.items.length > 0) {
                    heroLiveCount.textContent = `${data.items.length} Hardware SKUs Ready in Ahmedabad`;
                }
            })
            .catch(() => {});
    }

    /* ══════════════════════════════════════════
       5. GSAP + ScrollTrigger Choreography
       ══════════════════════════════════════════ */
    if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
        window.gsap.registerPlugin(window.ScrollTrigger);
        const mm = window.gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
            // Kinetic hero masked split-line entrance
            window.gsap.from('.hero-line-inner', {
                yPercent: 110,
                opacity: 0,
                duration: 0.85,
                stagger: 0.1,
                ease: 'power4.out',
                clearProps: 'transform,opacity',
            });

            window.gsap.from('.hero-fade', {
                y: 22,
                opacity: 0,
                duration: 0.75,
                stagger: 0.1,
                delay: 0.28,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
            });

            // Multi-plane scroll-scrubbed 3D depth parallax
            window.gsap.to('#heroDepthBack', {
                yPercent: 18,
                ease: 'none',
                scrollTrigger: {
                    trigger: '#hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 0.6,
                },
            });

            window.gsap.to('#heroBgImg', {
                yPercent: 8,
                scale: 1.14,
                ease: 'none',
                scrollTrigger: {
                    trigger: '#hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 0.5,
                },
            });

            // Enterprise rack banner parallax
            window.gsap.to('.rack-parallax-img', {
                yPercent: 10,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.rack-banner',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.7,
                },
            });

            // Section headline reveals
            window.gsap.utils.toArray('.gsap-reveal').forEach((el) => {
                window.gsap.from(el, {
                    y: 28,
                    opacity: 0,
                    duration: 0.75,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 84%',
                        once: true,
                    },
                });
            });

            // Staggered bento & card reveals
            window.gsap.utils.toArray('.bento-grid, .ent-pillars, .testimonials-grid').forEach((group) => {
                const cards = group.querySelectorAll('.gsap-card');
                if (!cards.length) return;
                window.gsap.from(cards, {
                    y: 32,
                    opacity: 0,
                    duration: 0.7,
                    stagger: 0.08,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: group,
                        start: 'top 82%',
                        once: true,
                    },
                });
            });
        });
    }

    /* ══════════════════════════════════════════
       6. Cursor-Tracking Spotlight & Magnetic CTAs
       ══════════════════════════════════════════ */
    if (!prefersReducedMotion && isFinePointer) {
        document.querySelectorAll('.spotlight-card').forEach((card) => {
            card.addEventListener('pointermove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                card.style.setProperty('--my', `${e.clientY - rect.top}px`);
            });
        });

        document.querySelectorAll('.magnetic').forEach((el) => {
            el.addEventListener('pointermove', (e) => {
                const rect = el.getBoundingClientRect();
                const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
                const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
                el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
            });
            el.addEventListener('pointerleave', () => {
                el.style.transform = 'translate3d(0, 0, 0)';
            });
        });
    }

    /* ══════════════════════════════════════════
       7. Animated Number Counters
       ══════════════════════════════════════════ */
    const counters = document.querySelectorAll('.stat-num[data-count]');
    let countersRan = false;

    const runCounters = () => {
        if (countersRan) return;
        countersRan = true;
        counters.forEach((el) => {
            const target = parseInt(el.dataset.count, 10);
            if (prefersReducedMotion) {
                el.textContent = `${target.toLocaleString('en-IN')}+`;
                return;
            }
            const start = performance.now();
            const dur = 1600;
            const step = (now) => {
                const p = Math.min(1, (now - start) / dur);
                const eased = 1 - Math.pow(1 - p, 3);
                el.textContent = `${Math.round(eased * target).toLocaleString('en-IN')}+`;
                if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
    };

    if (counters.length) {
        const obs = new IntersectionObserver((entries) => {
            if (entries.some((e) => e.isIntersecting)) {
                runCounters();
                obs.disconnect();
            }
        }, { threshold: 0.25 });
        counters.forEach((c) => obs.observe(c));
    }

    /* ══════════════════════════════════════════
       8. Interactive Laptop Upgrade Configurator
       ══════════════════════════════════════════ */
    const ramGroup = document.getElementById('ramOptions');
    const ssdGroup = document.getElementById('ssdOptions');
    const cfgTotal = document.getElementById('cfgTotal');
    const cfgBreakdown = document.getElementById('cfgBreakdown');
    const cfgBootVal = document.getElementById('cfgBootVal');
    const cfgBootBar = document.getElementById('cfgBootBar');
    const cfgMultiVal = document.getElementById('cfgMultiVal');
    const cfgMultiBar = document.getElementById('cfgMultiBar');
    const cfgWhatsAppBtn = document.getElementById('cfgWhatsAppBtn');

    if (ramGroup && ssdGroup && cfgTotal) {
        let selectedRam = ramGroup.querySelector('.active');
        let selectedSsd = ssdGroup.querySelector('.active');

        const updateConfigurator = () => {
            const ramPrice = parseInt(selectedRam?.dataset.price || '0', 10);
            const ssdPrice = parseInt(selectedSsd?.dataset.price || '0', 10);
            const total = ramPrice + ssdPrice;
            const bootGain = parseInt(selectedSsd?.dataset.boot || '0', 10);
            const multiGain = parseInt(selectedRam?.dataset.boost || '0', 10);

            cfgTotal.textContent = total > 0 ? `₹${total.toLocaleString('en-IN')}` : '₹0';
            const parts = [];
            if (ramPrice > 0) parts.push(selectedRam.dataset.label);
            if (ssdPrice > 0) parts.push(selectedSsd.dataset.label);
            cfgBreakdown.textContent = parts.length
                ? `${parts.join(' + ')} · Incl. 18% GST`
                : 'Select at least one component to calculate upgrade pricing';

            cfgBootVal.textContent = `+${bootGain}%`;
            cfgBootBar.style.transform = `scaleX(${Math.max(0.06, bootGain / 100)})`;
            cfgMultiVal.textContent = `+${multiGain}%`;
            cfgMultiBar.style.transform = `scaleX(${Math.max(0.06, multiGain / 100)})`;

            const summary = parts.length ? parts.join(' + ') : 'a laptop RAM/SSD upgrade';
            const msg = `Hi Shreeji Infotech! I configured ${summary} (Est. ₹${total.toLocaleString('en-IN')} incl. GST) on your website and would like to book an upgrade.`;
            if (cfgWhatsAppBtn) {
                cfgWhatsAppBtn.href = `https://wa.me/919377704344?text=${encodeURIComponent(msg)}`;
            }
        };

        ramGroup.querySelectorAll('.pill-opt').forEach((btn) => {
            btn.addEventListener('click', () => {
                ramGroup.querySelectorAll('.pill-opt').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                selectedRam = btn;
                updateConfigurator();
            });
        });

        ssdGroup.querySelectorAll('.pill-opt').forEach((btn) => {
            btn.addEventListener('click', () => {
                ssdGroup.querySelectorAll('.pill-opt').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                selectedSsd = btn;
                updateConfigurator();
            });
        });

        updateConfigurator();
    }

    /* ══════════════════════════════════════════
       9. Enquiry & B2B Forms → WhatsApp
       ══════════════════════════════════════════ */
    const enquiryForm = document.getElementById('enquiryForm');
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('formName').value.trim();
            const phone = document.getElementById('formPhone').value.trim();
            const product = document.getElementById('formProduct').value;
            const message = document.getElementById('formMessage').value.trim();

            if (!name || !phone || !product) {
                showToast('Please complete all required fields.', 'error');
                return;
            }

            let text = `Hi Shreeji Infotech!\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Interest:* ${product}\n`;
            if (message) text += `*Details:* ${message}\n`;
            text += `\nPlease share pricing and availability.`;

            if (typeof gtag === 'function') {
                gtag('event', 'enquiry_submit', { event_category: 'engagement', event_label: product, value: 1 });
            }

            showToast('Opening WhatsApp desk…', 'success');
            setTimeout(() => window.open(`https://wa.me/919377704344?text=${encodeURIComponent(text)}`, '_blank'), 450);
            enquiryForm.reset();
        });
    }

    const b2bForm = document.getElementById('b2bEnquiryForm');
    if (b2bForm) {
        b2bForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('b2bName').value.trim();
            const company = document.getElementById('b2bCompany').value.trim();
            const phone = document.getElementById('b2bPhone').value.trim();
            const email = document.getElementById('b2bEmail').value.trim() || 'N/A';
            const interest = document.getElementById('b2bInterest').value;
            const message = document.getElementById('b2bMessage').value.trim();

            if (!name || !company || !phone || !interest || !message) {
                showToast('Please complete all required B2B fields.', 'error');
                return;
            }

            const text = `*[Corporate B2B RFQ]*\n\n*Company:* ${company}\n*Contact:* ${name}\n*Phone:* ${phone}\n*Email:* ${email}\n*Requirement:* ${interest}\n\n*Scope:*\n${message}`;

            if (typeof gtag === 'function') {
                gtag('event', 'b2b_lead_submit', { event_category: 'engagement', event_label: interest, value: 1 });
            }

            showToast('Opening B2B WhatsApp desk…', 'success');
            setTimeout(() => window.open(`https://wa.me/919377704344?text=${encodeURIComponent(text)}`, '_blank'), 450);
            b2bForm.reset();
        });
    }

    document.querySelectorAll('.product-link[data-product]').forEach((link) => {
        link.addEventListener('click', () => {
            const select = document.getElementById('formProduct');
            if (select) select.value = link.dataset.product;
        });
    });

    /* ══════════════════════════════════════════
       10. Toast Helper
       ══════════════════════════════════════════ */
    function showToast(message, type = 'info') {
        document.querySelector('.toast')?.remove();
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<i class="ph-fill ph-${type === 'success' ? 'check-circle' : 'warning-circle'}"></i><span>${message}</span>`;
        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 350);
        }, 2800);
    }
});
