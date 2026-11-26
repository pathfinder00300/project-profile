const tabLinks = document.querySelectorAll('#menu > li > a');
const panels = document.querySelectorAll('.folder > section');

function selectTab(selectedLink) {
    tabLinks.forEach((link) => {
        link.parentElement.classList.toggle('on', link === selectedLink);
    });

    panels.forEach((panel) => {
        panel.hidden = `#${panel.id}` !== selectedLink.hash;
    });
}

tabLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        selectTab(link);
    });
});

selectTab(document.querySelector('#menu > li.on > a') || tabLinks[0]);