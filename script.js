const btn = document.querySelector("#no");


btn.addEventListener("mouseover", (events) => {
    const maxX = window.innerWidth - btn.offsetWidth;
    const maxY = window.innerHeight - btn.offsetHeight;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    btn.style.left = `${newX}px`;
    btn.style.top = `${newY}px`;
})