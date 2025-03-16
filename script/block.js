    // BLOCK ITEMS
let header = document.querySelector('#header-section')
    header.style.display = 'none';


document.querySelector('#get_start')
    .addEventListener('click', (events) => {
        events.preventDefault();
        
        let accountName = document.querySelector('#account-name').value.trim(); 
        let pinNumber = document.querySelector('#pin-number').value.trim();
        let convertNumber = parseInt(pinNumber);
       
        let bannerSection = document.querySelector('#banner-section');
        let header = document.querySelector('header');

        if (accountName === '') {  
            alert('Please Tell Use Your Name First');  
            return;
        }

        if (isNaN(convertNumber)) {
            alert('Get Your Login Code');  
            return;
        }

        if (convertNumber != 123456) {  
            alert('Oops..! Your Password Is ');  
            return;
        } 
    
        header.style.display = 'block';  
        bannerSection.style.display = 'none';  
    });
