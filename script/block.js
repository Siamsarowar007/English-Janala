    // BLOCK ITEMS
 
let header = document.querySelector('#header-section')
    header.style.display = 'none';

let lesson = document.querySelector('#lesson-section')
    lesson.style.display = 'none';

let frequently = document.querySelector('#frequently-section')
    frequently.style.display = 'none';


document.querySelector('#get_start')
    .addEventListener('click', (events) => {
        events.preventDefault();
        
        let accountName = document.querySelector('#account-name').value.trim(); 
        let pinNumber = document.querySelector('#pin-number').value.trim();
        let convertNumber = parseInt(pinNumber);
       
        let bannerSection = document.querySelector('#banner-section');
        let header = document.querySelector('header');

        if (accountName === '') {  
            alert('Please Tell use your name first');  
            return;
        }

        if (isNaN(convertNumber)) {
            alert('Get your login code');  
            return;
        }
        // successful & error 
        if (convertNumber === 123456) {  
            Swal.fire({
                title: "অভিনন্দন!",
                text: " চলুন, আজ নতুন কিছু জানার আনন্দে পথচলা শুরু করি!",
                icon: "success"
              });
        } else {  
            alert('Oops..!your password is incorrect');  
            return;
        }
    
        header.style.display = 'block';  
        lesson.style.display = 'block';
        frequently.style.display = 'block';  
        bannerSection.style.display = 'none';  
    });
