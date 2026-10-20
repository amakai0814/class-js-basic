const accordionBtn = document.getElementById('accordion-btn');
const accordionItem = document.querySelector('.accordion-item');

accordionBtn.addEventListener('click', () => {
    accordionItem.classList.toggle('is-open');
});
