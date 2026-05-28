function openMenu() {
    const containerAside = document.getElementById("container-aside");

    if (containerAside) {
        containerAside.classList.add("menu-open");
        containerAside.classList.remove("menu-close");
    }
}

function closeMenu() {
    const containerAside = document.getElementById("container-aside");

    if (containerAside) {
        containerAside.classList.remove("menu-open");
        containerAside.classList.add("menu-close");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const menuIcon = document.getElementById("menu-icon");
    const closeAside = document.getElementById("close-aside");

    if (menuIcon) menuIcon.addEventListener("click", openMenu);
    if (closeAside) closeAside.addEventListener("click", closeMenu);
});