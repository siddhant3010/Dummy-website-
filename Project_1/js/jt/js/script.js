// Fade-in animation when page loads

window.addEventListener("load", () => {

    const logo = document.querySelector("main img");
    const text = document.querySelector("main p");
    const input = document.querySelector("main input");

    logo.style.opacity = "0";
    text.style.opacity = "0";
    input.style.opacity = "0";

    logo.style.transform = "translateY(-40px)";
    text.style.transform = "translateY(40px)";
    input.style.transform = "translateY(40px)";

    setTimeout(() => {
        logo.style.transition = "all 1s ease";
        logo.style.opacity = "1";
        logo.style.transform = "translateY(0)";
    }, 200);

    setTimeout(() => {
        text.style.transition = "all 1s ease";
        text.style.opacity = "1";
        text.style.transform = "translateY(0)";
    }, 600);

    setTimeout(() => {
        input.style.transition = "all 1s ease";
        input.style.opacity = "1";
        input.style.transform = "translateY(0)";
    }, 1000);
});


// Search box glow effect

const searchBox = document.querySelector("input");

searchBox.addEventListener("keyup", () => {

    if(searchBox.value.length > 0){
        searchBox.style.border = "2px solid #e23744";
    }
    else{
        searchBox.style.border = "none";
    }
});


// Navbar background on scroll

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){
        header.style.background = "rgba(226,55,68,0.95)";
        header.style.backdropFilter = "blur(10px)";
        header.style.transition = ".4s";
    }
    else{
        header.style.background = "transparent";
    }
});