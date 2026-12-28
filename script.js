document.addEventListener("DOMContentLoaded", function() {

    const brainParts = document.querySelectorAll(".brain-part");

    const brainName = document.getElementById("brain-name");
    const brainText = document.getElementById("brain-text");
    const brainConnection = document.getElementById("brain-connection");

    brainParts.forEach(part => {

        part.addEventListener("click", function() {

            brainName.textContent = this.dataset.name;

            brainText.textContent = this.dataset.info;

            brainConnection.textContent = this.dataset.connection;

        });

    });

});