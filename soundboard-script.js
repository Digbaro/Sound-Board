// =====================================================
// PROJECT: Campus Sound Board
// STUDENT COPY — no answer key included
// =====================================================
// Every button should work TWO ways: clicking it with
// the mouse, or pressing the matching key on the
// keyboard. Either way, the button should briefly show
// the "pressed" animation and play its sound.

// STEP 1: Respond to clicks
// For EACH button on the page, add a click event
// listener. When clicked:
//   - Figure out which button was clicked (hint: "this"
//     inside the listener, or event.target)
//   - Play the sound that matches that button's id
//   - Add the "pressed" class, then remove it again after
//     a short delay (150ms)
// Hint: use document.querySelectorAll to grab all the
// buttons at once, then loop over them instead of writing
// 7 separate listeners by hand.

// Your code here
    let buttons = document.querySelectorAll(".sound-btn");
// listener for each button
    buttons.forEach(function(button) {
        button.addEventListener("click", function() {
            let buttonId = this.id;
            makeSound(buttonId);
            this.classList.add("pressed");
            let self = this;
            setTimeout(function() {
                self.classList.remove("pressed");
            }, 150);
        });
    });


// STEP 2: Respond to keyboard presses
// Add ONE event listener to the whole document that
// listens for keydown events.
//   - Check event.key to figure out which key was pressed
//   - If it matches one of your 7 sound board ids, play
//     the matching sound and trigger the same "pressed"
//     animation on the corresponding button

// Your code here
document.addEventListener("keydown", function(event) {
    makeSound(event.key);
});


// STEP 3: Avoid duplicate code
// You should NOT write two separate blocks of logic that
// each independently play sounds and add the class.
// Instead, write ONE reusable function (e.g.
// playSound(key)) that both your click listeners and your
// keydown listener call.

// Your makeSound function here
function makeSound(key) {
    switch (key) {
        case "1":
            let soundA = new Audio("sounds/Do.mp3");
            soundA.play();
            break;
        case "2":
            let soundB = new Audio("sounds/Re.mp3");
            soundB.play();
            break;
        case "3":
            let soundC = new Audio("sounds/Mi.mp3");
            soundC.play();
            break;
        case "4":
            let soundD = new Audio("sounds/Fa.mp3");
            soundD.play();
            break;
        case "5":
            let soundE = new Audio("sounds/5.wav");
            soundE.play();
            break;
        case "6":
            let soundF = new Audio("sounds/La.mp3");
            soundF.play();
            break;
        case "7":
            let soundG = new Audio("sounds/7.wav");
            soundG.play();
            break;
    }
}