import translations from "./translations.js"
// start lenguage

const lengSelector = document.querySelector("#select1");

lengSelector.addEventListener("change", (event) => {
    setleng(event.target.value);
    localStorage.setItem('lang',event.target.value);

});
document.addEventListener('DOMContentLoaded', () => {
    const language = localStorage.getItem("lang");
    setleng(language);
})
const setleng = (language) =>{
    const elemnts = document.querySelectorAll("[data-trn]");
    elemnts.forEach((elemnt) => {
        const trnkey = elemnt.getAttribute("data-trn")
        elemnt.textContent = translations[language][trnkey];
    });
    document.dir = language === 'ar' ? 'rtl' : 'ltr';
    

};

const ring = document.getElementById('ring');
const range = document.getElementById('range');
const label = document.getElementById('label');


const r = 40;
const circumference = 2 * Math.PI * r;


ring.style.strokeDasharray = `${circumference} ${circumference}`;
ring.style.strokeDashoffset = circumference;


function setProgress(percent){
const clamped = Math.max(0, Math.min(100, percent));
const offset = circumference - (clamped / 100) * circumference;
ring.style.strokeDashoffset = offset;
label.textContent = Math.round(clamped) + '%';
range.value = clamped;
}


range.addEventListener('input', (e)=> setProgress(e.target.value));


// تحريك تدريجي من 0 إلى 85%
let progress = 0;
const target = 85;
const duration = 1500; // مدة التحريك بالمللي ثانية
const interval = 20; // سرعة التحديث
const step = (target / (duration / interval));


const animate = setInterval(() => {
progress += step;
if (progress >= target) {
progress = target;
clearInterval(animate);
}
setProgress(progress);
}, interval);

// end lenguage