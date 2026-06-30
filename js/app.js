//1{;
    // STRINGS = ALPHABETS MUST INCLUDE ""
    // NUMBERS = MUST NOT INCLUDE ""
    // ALERT=WELCOMING MESSAGE
    alert("WELCoME tO MY PAGe... CLIcK (OK) TO PROceED")
    // console.log("My name is " + name, ".I am " + age,", And i am from " + city)
    // QUERYSELECTORALL.... QYERYSELECTOR... 
    // let see = document.querySelectorAll(".nav-menu a");
    // see[4].textContent = "get in touch"
    // see[2].textContent = "welcome"
    // see[0].textContent = "hi"
    // DOCUMENT + . + QUERYSELECTOR + (" ")
    // message.style.backgroundColor = "green"
    // message.style.padding = "100px"
    // EVENTLISTENERS
    // DOCUMENT + . + ADDEVENTLISTENERS + ("TWO ARGUMENT. "MAIN" + ()= > {FUNCTION})
    // setInterval + (()=>{put thr function here},2000(dis equals 2 sec))
 

const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const clientName = document.getElementById("name").value.trim();

    // Dynamically insert confirmation data
    formFeedback.textContent = `Thank you, ${clientName}! Your message has been sent successfully.`;

    // Use our custom utility behavior
    formFeedback.classList.remove("hidden");
    formFeedback.classList.add("success-msg");

    contactForm.reset();

    // Clear notification message view safely after a delay
    setTimeout(() => {
      formFeedback.classList.add("hidden");
      formFeedback.classList.remove("success-msg");
    }, 5000);
});


const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    navToggle.classList.toggle("open");
  });

const roles = [
    "Frontend Developer",
    "Web Developer",
    "Digital Creator",
    "UI Designer",
    "Freelancer",
];

let index = 0;
const roleText = document.querySelector(".changing-text");

setInterval(() => {
    // console.log(index);
    index++;
if (index > 4) {
    index = 0;
}
roleText.textContent = roles[index];
}, 2000);

const filterbtns = document.querySelectorAll('.filter-btn');
const cards =document.querySelectorAll('.project-card');

filterbtns.forEach(btn=>{
    btn.addEventListener("click", () =>{
        const filter =btn.dataset.filter;
        console.log(filter)
        cards.forEach(el => {
            if (el.dataset.category === filter || filter == "all"){
                el.classList.remove("hide");
            }else{
                 el.classList.add("hide")
            }
               
            
        })
    })
})