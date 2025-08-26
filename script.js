document.addEventListener("DOMContentLoaded", function () {
    const searchBox = document.querySelector("input");

    // Animate the input box on focus
    searchBox.addEventListener("focus", () => {
        searchBox.style.border = "2px solid red";
    });

    searchBox.addEventListener("blur", () => {
        searchBox.style.border = "none";
    });

    // Simple typing effect for the paragraph
    const textElement = document.querySelector("main p");
    const text = textElement.textContent;
    let i = 0;
    textElement.textContent = "";

    function typeText() {
        if (i < text.length) {
            textElement.textContent += text.charAt(i);
            i++;
            setTimeout(typeText, 50); // typing speed
        }
    }

    typeText();
});
