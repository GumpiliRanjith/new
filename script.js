let button = document.getElementById("btn");
let msg = document.getElementById("msg");

button.addEventListener("click", function() {
    msg.textContent = "Button clicked!";
});