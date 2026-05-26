document.addEventListener('DOMContentLoaded', () => {
    
    // 1. تتبع مؤشر الماوس المزدوج فائق الدقة المطور (Liquid Cursor Physics)
    const cursor = document.querySelector('.supreme-cursor');
    const cursorDot = document.querySelector('.supreme-cursor-dot');
    
    window.addEventListener('mousemove', (e) => {
        cursor.animate({
            left: `${e.clientX}px`,
            top: `${e.clientY}px`
        }, { duration: 150, fill: "forwards" });

        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
        
        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    });

    const hoverables = document.querySelectorAll('.tilt-card, .pro-button, .nav-cta, .nav-logo-holder, a');
    hoverables.forEach(item => {
        item.addEventListener('mouseenter', () => document.body.classList.add('element-hovered'));
        item.addEventListener('mouseleave', () => document.body.classList.remove('element-hovered'));
    });

    // 2. شريط تقدم القراءة العلوي (Top Progress Bar)
    const progressBar = document.querySelector('.scroll-progress');
    window.addEventListener('scroll', () => {
        const windowScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        progressBar.style.width = `${(windowScroll / height) * 100}%`;
    });

    // 3. آلية تفاعل كروت الـ 3D وبؤرة الضوء المتقاطعة الفاخرة
    const cards = document.querySelectorAll('.tilt-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--card-x', `${x}px`);
            card.style.setProperty('--card-y', `${y}px`);
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((centerY - y) / centerY) * 8; 
            const rotateY = ((x - centerX) / centerX) * 8;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });

    // 4. محرك ظهور الكروت التدريجي الانسيابي عند النزول بالفأرة
    const fadeElements = document.querySelectorAll('.animate-fade');
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => scrollObserver.observe(el));

    // 5. آلية الأزرار والشعارات المغناطيسية (Magnetic Engine)
    const magneticButtons = document.querySelectorAll('.magnetic');
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // 6. ميكانيكية العودة الفورية والسلسة للأعلى عند الضغط على الشعار الجامعي
    const scrollTopBtn = document.querySelector('.scroll-to-top');
    if(scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});