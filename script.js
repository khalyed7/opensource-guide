// script.js — تفاعلات بسيطة ومنظمة

document.addEventListener('DOMContentLoaded', function(){
    
    // 1. تحديث السنة في الفوتر لجميع العناصر التي لها ID يبدأ بـ 'year'
    const yearElements = document.querySelectorAll('[id^="year"]');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(el => {
        el.textContent = currentYear;
    });

    // 2. تفعيل زر قائمة الهاتف (Mobile Menu Toggle)
    const mobileBtns = document.querySelectorAll('#mobileMenuBtn, #mobileMenuBtn2');
    const nav = document.querySelector('.main-nav');
    
    if (nav && mobileBtns.length > 0) {
        mobileBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // إضافة أو إزالة كلاس 'is-open' الذي يتحكم في عرض القائمة عبر CSS
                nav.classList.toggle('is-open'); 
            });
        });
    }

    // 3. Smooth scroll to anchors (التمرير السلس للروابط الداخلية)
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e){
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
        });
    });
});