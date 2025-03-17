// load all categories

function loadCategories() {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((data) => displayData(data.data));
}


// display category 


function displayData(data) {
    const btnContainer = document.getElementById("btn-container");
    btnContainer.innerHTML = ""; 

    data.forEach((information) => {
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
            <button id="btn-${information.id}" class="btn rounded-l text-[#422AD5] border-[#422AD5] hover-btn" data-level="${information.level_no}">
                <img src="assets/fa-book-open.png" alt=""> Lesson - ${information.level_no}
            </button>
        `;
        btnContainer.append(btnDiv);
    });

    // handle click btn
    btnContainer.addEventListener('click', function (e) {
        const clickedBtn = e.target.closest('button');
        if (clickedBtn) {
            const level = clickedBtn.dataset.level;
            console.log('Selected Level:', level);
            const allButtons = btnContainer.querySelectorAll('button');
            allButtons.forEach(btn => btn.classList.remove('active-btn'));
            clickedBtn.classList.add('active-btn');


            loadWords(level);
        }
    });
}

// load words
function loadWords(selectedLevel) {
    fetch("https://openapi.programming-hero.com/api/words/all")
        .then((response) => response.json())
        .then((data) => displayWords(data.data, selectedLevel));
}

// display Cards
const displayWords = (words, selectedLevel) => {
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";
    const filteredWords = words.filter(word => word.level == selectedLevel);

    if (filteredWords.length === 0) {
        wordContainer.innerHTML = `
            <div class="col-span-full flex flex-col justify-center items-center text-center py-10">
                <img class="m-4" src="assets/alert-error.png" alt="">
                <p class="text-sm mb-2">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h1 class="text-4xl font-bold">নেক্সট Lesson এ যান</h1>
            </div>
        `;
        return;
    }

    filteredWords.forEach(word => {
        const dataCard = document.createElement("div");
        dataCard.classList.add('card-body', 'bg-base-100', 'card-lg', 'text-center' , 'rounded-xl', 'shadow-sm','hover-card');
        dataCard.innerHTML = `
            <h1 class="card-word-title font-bold text-2xl mb-2">${word.word}</h1>
            <p class="meaning font-semibold text-sm mb-2">Meaning / Pronunciation</p>
            <h2 class="translation font-bold text-xl">"${word.meaning} / ${word.pronunciation}"</h2>
            <div class="controls flex justify-between">
                <button onclick="handleDetails('${word.id}')" class="info-btn rounded-md p-4 bg-[#1A91FF10] fa-solid fa-circle-info"></button>
                <button onclick="playAudio('${word.word}')" class="audio-btn rounded-md p-4 bg-[#1A91FF10] fa-solid fa-volume-high"></button>
            </div>
        `;
        wordContainer.append(dataCard);
    });
};


// handle modal
const handleDetails = async (id) => {
    const response = await fetch(`https://openapi.programming-hero.com/api/word/${id}`);
    const data = await response.json();

    const modal = document.getElementById('details_modal');
    const title = document.getElementById('modal-word-title');
    const meaning = document.getElementById('modal-meaning');
    const sentence = document.getElementById('modal-sentence');
    const synonymsContainer = document.getElementById('modal-synonyms');

    // clear data
    synonymsContainer.innerHTML = '';

    //  modal
    title.innerHTML = `
        ${data.data.word} 
        (<span class="text-gray-500">${data.data.pronunciation}</span>)
        <span id="play-audio" class="cursor-pointer text-xl text-blue-600 hover:text-blue-800 transition" title="Pronounce">🎙️</span>
    `;
    meaning.innerText = data.data.meaning;
    sentence.innerText = data.data.sentence;

    meaning.innerText = data.data.meaning ? data.data.meaning : 'খুঁজে পাওয়া যাচ্ছে না';
    
    if (data.data.synonyms && data.data.synonyms.length > 0) {
        data.data.synonyms.forEach(synonym => {
            const span = document.createElement('span');
            span.innerText = synonym;
            span.classList = 'px-3 py-1 bg-gray-200 rounded-lg';
            synonymsContainer.appendChild(span);
        });
    } else {
        // null text
        const helloMessage = document.createElement('span');
        helloMessage.innerText = '"অর্থ নেই / অবানডান্ট "';
        helloMessage.classList = 'px-3 py-1 bg-gray-200 rounded-lg';
        synonymsContainer.appendChild(helloMessage);
    }

    // pronunciation
    const playAudio = document.getElementById('play-audio');
    playAudio.onclick = () => {
        const utterance = new SpeechSynthesisUtterance(data.data.word);
        utterance.lang = 'en-US';
        speechSynthesis.speak(utterance);
    };

    // Modal
    modal.showModal();
    };


    // audio
    const playAudio = (word) => {
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        speechSynthesis.speak(utterance);
    };

    //call
    loadCategories();

    //  loader show/hide 



