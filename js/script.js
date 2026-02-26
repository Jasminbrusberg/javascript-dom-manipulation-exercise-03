"use strict"; 

// Funktion erklæring
function updateBackground() {
const width = window.innerWidth;
    if (width < 640){
        document.body.style.background = "purple";
    }
    else if (width < 760){
        document.body.style.background = "yellow";
    }

    else {
        document.body.style.background = "lightgray"; 
    }

      else if (width < 900px){
        document.body.style.background = "blue";
    }


}
// Kør ved load
updateBackground();

// Kør igen når vinduet ændres
window.addEventListener("resize", updateBackground);

