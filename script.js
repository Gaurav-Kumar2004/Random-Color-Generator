let btn = document.querySelector("button");

btn.addEventListener("click", function() {
    
    // Set random color value in h3
    let h3 = document.querySelector("h3");
    let randomColor = getRandomColor();
    h3.innerText = randomColor;
    // h3.style.color = randomColor;
    console.log("Color updated");

    // Change DIV color
    let div = document.querySelector("div");
    div.style.backgroundColor = randomColor;
});


// Generating RGB values
function getRandomColor () {    
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);
    let color = `rgb(${red}, ${green}, ${blue})`;
    return color;
}