// كود بسيط للتأثيرات

// تأثير التمرير للشريط
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(35, 39, 42, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = 'var(--dark-color)';
        header.style.backdropFilter = 'none';
    }
});

// تأثير عند التمرير للأقسام
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// إضافة تأثير لبطاقات التصاميم والقوانين
document.querySelectorAll('.design-card, .rule, .feature, .step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// رسالة ترحيبية عند التحميل
window.addEventListener('load', function() {
    console.log('🎨 مرحباً بك في موقع سيرفر C5 لتصاميم الديسكورد!');
    console.log('💫 نتمنى لك تجربة ممتعة معنا');
});

// تحديث التاريخ في الفوتر
document.addEventListener('DOMContentLoaded', function() {
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-info p:first-child');
    if (yearElement) {
        yearElement.textContent = yearElement.textContent.replace('2023', currentYear);
    }
});