const brainParts = document.querySelectorAll(".brain-part");

const brainName = document.getElementById("brain-name");
const brainText = document.getElementById("brain-text");

brainParts.forEach(part => {
    part.addEventListener("click", function() {
        brainName.textContent = this.dataset.name;
        brainText.textContent = this.dataset.info;
    });
});