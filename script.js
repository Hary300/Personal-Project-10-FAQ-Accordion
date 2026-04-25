let activeIndex = null;
const items = document.querySelectorAll('.item');

items.forEach((i, index) => {
  const btn = i.querySelector('button');

  btn.addEventListener('click', function () {
    if (index === activeIndex) {
      activeIndex = null;
    } else {
      activeIndex = index;
    }
    renderAccordion();
  });
});

function renderAccordion() {
  items.forEach((i, index) => {
    const content = i.querySelector('p');

    if (index === activeIndex) {
      i.classList.add('active');
      content.style.height = content.scrollHeight + 'px';
    } else {
      i.classList.remove('active');
      content.style.height = '0px';
    }
  });
}
