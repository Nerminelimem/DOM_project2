// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Select elements
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    // Function to generate random HEX color
    function getRandomColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";

        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }

        return color;
    }

    // Add click event listener
    changeColorBtn.addEventListener("click", function () {

        const newColor = getRandomColor();

        colorBox.style.backgroundColor = newColor;

        console.log("New Color:", newColor);
    });

});