const typing = document.querySelector('.typing');
const text = typing.textContent;

typing.style.minWidth = typing.offsetWidth + 'px';
typing.textContent = '';

let index = 0;

function typeWriter() {
    if (index < text.length) {
        typing.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 150);
    }
}

typeWriter();