const modal = document.querySelector('.modal');
const button1 = document.querySelector('#button1');
const button2 = document.querySelector('#button2');
const button3 = document.querySelector('#button3');
const closebutton = document.querySelector('.modal__container--close');

button1.addEventListener('click', ()=> {
    modal.classList.remove('hidden')
    modal.classList.add('visible')
});
button2.addEventListener('click', ()=> {
    modal.classList.remove('hidden')
    modal.classList.add('visible')
});
button3.addEventListener('click', ()=> {
    modal.classList.remove('hidden')
    modal.classList.add('visible')
});
closebutton.addEventListener('click', ()=> {
    console.log('aca');
    
    modal.classList.add('hidden')
    modal.classList.remove('visible')
});