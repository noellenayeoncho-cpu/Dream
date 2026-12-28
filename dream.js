const brainParts = document.querySelectorAll(".brain-part");

const brainName = document.getElementById("brain-name");
const brainText = document.getElementById("brain-text");
const brainConnection = document.getElementById("brain-connection");

brainParts.forEach(part => {

    part.addEventListener("click", () => {

        brainName.innerText = part.getAttribute("data-name");

        brainText.innerText = part.getAttribute("data-info");

        brainConnection.innerText = part.getAttribute("data-connection");

    });

});