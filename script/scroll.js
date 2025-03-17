// faq scroll section
document.addEventListener('DOMContentLoaded', function () {
    console.log('Scroll JS Loaded'); 

    const faqBtn = document.getElementById('faq-btn');
    const faqSection = document.getElementById('frequently-section');

    if (faqBtn && faqSection) {
        faqBtn.addEventListener('click', function () {
            console.log('FAQ Button Clicked'); 
            faqSection.scrollIntoView({
                behavior: 'smooth'
            });
        });
    } else {
        console.error('FAQ Button or Section not found');
    }
});

// learn scroll section

document.addEventListener('DOMContentLoaded', function () {
    console.log('Scroll JS Loaded'); 

    const learnBtn = document.getElementById('learn-btn');
    const lessonSection = document.getElementById('lesson-section');

    console.log('learnBtn:', learnBtn); 
    console.log('lessonSection:', lessonSection); 

    if (learnBtn && lessonSection) {
        learnBtn.addEventListener('click', function () {
            console.log('Learn Button Clicked');
            lessonSection.scrollIntoView({
                behavior: 'smooth'
            });
        });
    } else {
        console.error('Learn Button or Section not found');
    }
});

// logout section

document.querySelector('#logout-btn')
    .addEventListener('click', ()=>{
        window.location.href= "./index.html"
    })