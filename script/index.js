// console.log("Yooo");

// function loadCategories(){
//     console.log("catagory is loading");
//     fetch("https://openapi.programming-hero.com/api/levels/all")
//     .then((res)=>res.json())
//     .then((data)=>displayData(data.data));
// }
// function displayData(data){
//     console.log(data);
    
// }
// loadCategories();



function loadCategories(){
    console.log("category is loading");
    // fetch
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res)=>res.json())
    .then((data)=>displayData(data.data));
}

function loadWords(){
    fetch("https://openapi.programming-hero.com/api/words/all")
    .then((response)=>response.json())
    .then((data)=>displayWords(data.data))
    
}
// {
//     "id": 101,
//     "level_no": 1,
//     "lessonName": "Basic Vocabulary"
// }

function displayData(data){
    const btnContainer = document.getElementById("btn-container");
    for(let information of data){
        // console.log(information);
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML=`
        <button class="btn  rounded-l text-[#422AD5] border-[#422AD5] hover-btn
        "><img src="assets/fa-book-open.png" alt="">Lesson -${information.level_no }</button>
        `;
        btnContainer.append(btnDiv);
    }
}

// {
//     "id": 164,
//     "level": 6,
//     "word": "Pernicious",
//     "meaning": "হানিকর",
//     "pronunciation": "পার্নিশাস"
// }

const displayWords=(words)=>{
    const wordContainer = document.getElementById("word-container");

    // words.forEach(word=>{
    //     // console.log(word);
        
    //     const wordCard = document.crea
    // })

    for(let word of words){
        // console.log(word);
        const wordCard = document.createElement("div");
        wordCard.innerHTML=`
        
        `
    }
};

loadCategories();
loadWords();
