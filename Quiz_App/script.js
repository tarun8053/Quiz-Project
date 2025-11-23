
document.addEventListener("DOMContentLoaded",function (){
let quizData = {
    sections: [

        // 0. JAVASCRIPT DOM
        {
            id: 0,
            name: "JavaScript DOM",
            questions: [
                {
                    question: "Which method is used to select an element by ID?",
                    options: ["getElementById()", "querySelectorAll()", "getElementsByClass()", "select()"],
                    answer: "getElementById()"
                },
                {
                    question: "Which method selects the first matching element?",
                    options: ["querySelector()", "querySelectorAll()", "getElement()", "selectOne()"],
                    answer: "querySelector()"
                },
                {
                    question: "Which property changes HTML content?",
                    options: ["innerHTML", "text()", "content", "htmlText"],
                    answer: "innerHTML"
                },
                {
                    question: "How do you create an element in DOM?",
                    options: ["createNode()", "makeElement()", "document.createElement()", "new Element()"],
                    answer: "document.createElement()"
                },
                {
                    question: "Which method removes an element?",
                    options: ["removeChild()", "delete()", "cut()", "clear()"],
                    answer: "removeChild()"
                },
                {
                    question: "Which property is used to set inline CSS?",
                    options: ["css", "style", "design", "setCss"],
                    answer: "style"
                },
                {
                    question: "Which event fires when a button is clicked?",
                    options: ["mouseover", "load", "click", "submit"],
                    answer: "click"
                },
                {
                    question: "Which method adds an event listener?",
                    options: ["on()", "listen()", "addEvent()", "addEventListener()"],
                    answer: "addEventListener()"
                },
                {
                    question: "Which property returns parent of an element?",
                    options: ["parentElement", "mainParent", "upperNode", "parent"],
                    answer: "parentElement"
                },
                {
                    question: "Which DOM property sets text only?",
                    options: ["textHTML", "innerText", "innerCode", "textHTML"],
                    answer: "innerText"
                }
            ]
        },

        // 1. JAVASCRIPT OOP
        {
            id: 1,
            name: "JavaScript OOP",
            questions: [
                {
                    question: "Which keyword creates a class?",
                    options: ["new", "class", "object", "create"],
                    answer: "class"
                },
                {
                    question: "What is used to create an object from class?",
                    options: ["class()", "object()", "new", "create()"],
                    answer: "new"
                },
                {
                    question: "Which method runs automatically in a class?",
                    options: ["start()", "run()", "constructor()", "init()"],
                    answer: "constructor()"
                },
                {
                    question: "Which concept allows one class to inherit another?",
                    options: ["Polymorphism", "Abstraction", "Inheritance", "Encapsulation"],
                    answer: "Inheritance"
                },
                {
                    question: "Which keyword inherits another class?",
                    options: ["inherits", "extends", "superclass", "copy"],
                    answer: "extends"
                },
                {
                    question: "Which keyword calls parent class constructor?",
                    options: ["call", "this", "super", "parent"],
                    answer: "super"
                },
                {
                    question: "Hiding internal details is known as?",
                    options: ["Encapsulation", "Abstraction", "Polymorphism", "Inheritance"],
                    answer: "Abstraction"
                },
                {
                    question: "Which OOP feature allows function overloading?",
                    options: ["Encapsulation", "Polymorphism", "Inheritance", "Shadowing"],
                    answer: "Polymorphism"
                },
                {
                    question: "Objects in JavaScript are stored as?",
                    options: ["Primitive", "Reference", "String", "Number"],
                    answer: "Reference"
                },
                {
                    question: "Which OOP principle bundles data + methods together?",
                    options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
                    answer: "Encapsulation"
                }
            ]
        },

        // 2. JAVASCRIPT API
        {
            id: 2,
            name: "JavaScript API",
            questions: [
                {
                    question: "Which API is used to store data in browser permanently?",
                    options: ["localStorage", "sessionStorage", "cookieAPI", "WebSQL"],
                    answer: "localStorage"
                },
                {
                    question: "Which API fetches data from server?",
                    options: ["fetch()", "get()", "request()", "dataAPI"],
                    answer: "fetch()"
                },
                {
                    question: "Which API is used for animations?",
                    options: ["Canvas API", "Animation API", "Web Animation API", "Motion API"],
                    answer: "Web Animation API"
                },
                {
                    question: "Which API is used to draw graphics?",
                    options: ["Canvas API", "Drawing API", "Graph API", "Render API"],
                    answer: "Canvas API"
                },
                {
                    question: "Which API gives browser storage that clears on tab close?",
                    options: ["localStorage", "sessionStorage", "cacheAPI", "cookieAPI"],
                    answer: "sessionStorage"
                },
                {
                    question: "Which API handles location of user?",
                    options: ["Geo API", "Location API", "Geolocation API", "Map API"],
                    answer: "Geolocation API"
                },
                {
                    question: "Which API handles background tasks?",
                    options: ["SetTimeout API", "Worker API", "Background API", "Server API"],
                    answer: "Worker API"
                },
                {
                    question: "Which API manages drag and drop?",
                    options: ["HTML5 Drag API", "Mouse API", "Drop API", "Pointer API"],
                    answer: "HTML5 Drag API"
                },
                {
                    question: "Which API handles audio and video?",
                    options: ["Media API", "Audio API", "Video API", "MediaStream API"],
                    answer: "MediaStream API"
                },
                {
                    question: "Which API shows alerts and prompts?",
                    options: ["Dialog API", "Alert API", "Window API", "Prompt API"],
                    answer: "Window API"
                }
            ]
        },

        // 3. ARRAY, STRING, & OBJECT
        {
            id: 3,
            name: "Array/String/Object",
            questions: [
                {
                    question: "Which method adds element at end of array?",
                    options: ["shift()", "push()", "pop()", "unshift()"],
                    answer: "push()"
                },
                {
                    question: "Which method removes last element?",
                    options: ["pop()", "push()", "splice()", "slice()"],
                    answer: "pop()"
                },
                {
                    question: "Which method converts array to string?",
                    options: ["join()", "split()", "toString()", "combine()"],
                    answer: "join()"
                },
                {
                    question: "Which string method removes whitespace?",
                    options: ["strip()", "remove()", "trim()", "slice()"],
                    answer: "trim()"
                },
                {
                    question: "Which method searches array elements?",
                    options: ["map()", "find()", "filter()", "includes()"],
                    answer: "find()"
                },
                {
                    question: "Which operator copies object values?",
                    options: ["spread (...)", "clone", "copy()", "extend()"],
                    answer: "spread (...)"
                },
                {
                    question: "Which method converts object to JSON?",
                    options: ["JSON.encode()", "JSON.make()", "JSON.stringify()", "object.toJSON()"],
                    answer: "JSON.stringify()"
                },
                {
                    question: "Which method breaks string into array?",
                    options: ["slice()", "split()", "join()", "cut()"],
                    answer: "split()"
                },
                {
                    question: "Arrays in JavaScript are?",
                    options: ["Primitive", "Object", "Function", "String"],
                    answer: "Object"
                },
                {
                    question: "Which method checks if an array contains an element?",
                    options: ["has()", "check()", "includes()", "exist()"],
                    answer: "includes()"
                }
            ]
        }
    ]
};


    
    initSections();

    function initSections(){
       let sections = document.querySelectorAll(".section"); 
       sections.forEach((section)=>{
            section.addEventListener("click",()=>{
                let sectionNumber = parseInt(section.getAttribute("data-section"));
                startQuiz(sectionNumber);
            })
       })
    }

    function startQuiz(index){
       let quizDataBank = quizData.sections[index].questions;
       let currQuestionIndex = 0;
       let score = 0;
       let answerSelector = false;

       document.getElementById("quiz-container").style.display = "none";
       document.getElementById("question-container").style.display = "block";
       showQuestion(currQuestionIndex);
       

       function showQuestion(){
        const questions =  quizDataBank[currQuestionIndex];
       const questionElemet =  document.getElementById("question");
       const optionsElement =  document.getElementById("option");
       question.textContent =questions.question;
       optionsElement.innerHTML = "";

       questions.options.forEach((option, index) => {
        let div = document.createElement("div");
        div.textContent = option;   
        optionsElement.appendChild(div);
        });


        let answered = false;
        Array.from(optionsElement.children).forEach((option,index) => {
            option.addEventListener("click", () => {

                if (answered) return;   

                answered = true;    
                if (option.innerHTML === questions.answer) {
                    option.style.background = "lightblue";
                    score++;
                    console.log(score);
                } else {
                    option.style.background = "#f35e5eff";
                }

                // disable all options visually
                Array.from(optionsElement.children).forEach(opt => {
                    opt.style.pointerEvents = "none";
                });

            });
        });
        
   

       }
       document.getElementById("next-button").addEventListener("click",()=>{
        if(currQuestionIndex >= quizDataBank.length){
            console.log("quiz Over")
        }
        else{
            currQuestionIndex++;
            showQuestion()
        }
         if(currQuestionIndex === quizDataBank.length){
            // let body =  document.querySelector("body");
            // body.innerHTML = "";
            // let div = document.createElement("div");
            // div.id = "scoreDiv";
            // body.appendChild(div)
            const body = document.body;
            body.innerHTML = "";
            const div = document.createElement("div");
            div.id = "scoreDiv";
            div.textContent =`Your score` + score+"/10"; 
            if(score > 5){
                div.innerHTML += `<h1>Congratulation You are Pass The test</h1>`
            }else{
                div.innerHTML += `<h1 style="color:red">Sorry, You are failed The test</h1>`
            
            }
           const btn = document.createElement("button");
           btn.id = "scorebtn";
            btn.textContent = "Restart Quiz";   // <-- Add text
            btn.addEventListener("click", () => {
                window.location.reload();       // simpler reload
            });
            div.appendChild(btn);
            body.appendChild(div);


         }
       })
    }

})