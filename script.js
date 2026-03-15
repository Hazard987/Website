var posx = 100;
var posy = 100;
document.addEventListener('keydown', function(event) {
        const element = document.getElementById("movable");
if (event.key == "ArrowUp") {
 const currentDown = parseInt(window.getComputedStyle(movable).top);
        movable.style.top = (currentDown - 10) + 'px';
}

if (event.key == "ArrowDown") {
 const currentDown = parseInt(window.getComputedStyle(movable).top);
        movable.style.top = (currentDown + 10) + 'px';
}
if (event.key == "ArrowLeft") {
        const currentLeft = parseInt(window.getComputedStyle(movable).left);
        movable.style.left = (currentLeft - 10) + 'px';
}
if (event.key == "ArrowRight") {
        const currentLeft = parseInt(window.getComputedStyle(movable).left);
        movable.style.left = (currentLeft + 10) + 'px';
}
});