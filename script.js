console.log('Oh, Really?');
alert('Flash warning???');

const button = document.getElementById('button');
const card = document.querySelector('.card');


button.addEventListener('click', () => {
    document.body.classList.toggle('darkmode');
    card.classList.toggle('darkmode');
    button.classList.toggle('darkmode');
});