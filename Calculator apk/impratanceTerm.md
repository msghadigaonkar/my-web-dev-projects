/X/g — the regular expression

/ ... / means this is a regex pattern.

X means "find the letter X" in the string.

g is the global flag — it means "replace all occurrences", not just the first one.

event.target
target is a property of the event object.

It tells you which element actually triggered the event.

Importance:-Works for multiple elements with one function

You don’t have to write separate event listeners for each button.

Instead, one function can handle clicks for all buttons and figure out which one was clicked using target.


syntax:-

document.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        console.log("You clicked:", e.target.innerText);
    }
});

