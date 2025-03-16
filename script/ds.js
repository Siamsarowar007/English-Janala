
document.addEventListener('DOMContentLoaded', function () {
    const faqBtn = document.getElementById('faq-btn');
    const faqSection = document.getElementById('frequently-section');

    if (faqBtn && faqSection) {
        faqBtn.addEventListener('click', function () {
            faqSection.scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
});