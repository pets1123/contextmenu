let customMenu = document.querySelector('.contextmenu');
let x = 0;
let y = 0;

document.addEventListener('mousemove', function(event) {
    x = event.clientX;
    y = event.clientY;
});

document.addEventListener('contextmenu', function(event) {
    event.preventDefault();
    customMenu.style.left = x + "px";
    customMenu.style.top = y + "px";
    customMenu.style.display = "block";
});

document.addEventListener('click', function(event) {
    event.preventDefault();
    customMenu.style.display = "none";
});