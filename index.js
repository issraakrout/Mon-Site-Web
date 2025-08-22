
let btn=document.querySelector("#btn");
btn.addEventListener("click",()=>{
    window.print();
})

function preloader(){
    document.querySelector(".loader").classList.add("hidden");
    document.querySelector(".portfolio").style.display = "block";
    document.querySelector("nav").style.display = "flex";
}

function FadeOut(){ 
    setInterval(preloader, 5000);
}

window.onload = FadeOut();

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const statusElement = document.getElementById('form-status');
    statusElement.style.display = 'block';
    statusElement.textContent = 'Envoi en cours...';
    statusElement.style.backgroundColor = '#fff3f7';
    
    setTimeout(() => {
        statusElement.textContent = 'Message envoyé avec succès !';
        statusElement.style.backgroundColor = '#d4edda';
        this.reset();
    }, 1500);
});

let test = new SpeechSynthesisUtterance("Issra is Here!");
speechSynthesis.speak(test);



