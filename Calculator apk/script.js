console.log('Welcome');
let string = "";
const result = document.querySelector(".res")
const buttons = document.querySelectorAll(".btn")
Array.from(buttons).forEach((btn) => {
    btn.addEventListener("click", (e) => {
        try {
            if (e.target.innerHTML == "=") {
                string = eval(string.replace(/X/g, "*"))  //eval() use for evaluate a string
            }
            else if (e.target.innerHTML == "AC") {
                string = ""
            }
            else if (e.target.innerHTML === "%") {
                string = String(parseFloat(string) / 100);
                result.innerHTML = string;
            }
            else if (e.target.innerHTML === "🗙") {
                // Remove last character from the string
                string = string.slice(0, -1);
                result.innerHTML = string || "0"; // Show 0 if empty
            }
            else if (e.target.innerHTML === "+/-") {
                string = String(parseFloat(string) * -1);
                result.innerHTML = string;
            }
            else {
                string = string + e.target.innerHTML;
            }
            console.log(e.target);
            result.innerHTML = string;
        } catch (error) {
            console.error("Error in Calculating operation:", error);
            result.innerHTML = "Error";
            string = "";

        };


    })
});

