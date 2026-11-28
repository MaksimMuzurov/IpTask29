var titleText = 'Привет, мой друг! Добро пожаловать на сайт группы отелей Selly Hotels!';

var promoTitle = document.getElementById('promoTitle'); 
promoTitle.innerText = titleText;                       

var age = prompt('Ваш возраст?');
var promoWrapper = document.getElementById('promoWrapper');

if (age < 16) {
    promoWrapper.classList.add('aquapark');
} else if (age >= 16 && age <= 35) {
    promoWrapper.classList.add('club');
}