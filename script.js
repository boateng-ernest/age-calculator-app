function formHandler() {
    const form = document.getElementById("age-calculator-form");
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        console.log("Form submitted");
    });
}

window.onload = () => {
    formHandler();
};
