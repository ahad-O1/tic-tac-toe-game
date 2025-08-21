let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");   // reset game button
let newGameBtn = document.querySelector("#new-btn"); // new game button
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg-content");

let turnO = true; // player O starts
// Winning patterns
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

// Game play
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
            box.style.color="red"
        } else {
            box.innerText = "X";
            turnO = true;
            box.style.color="blue"
        }
        box.disabled = true;
        checkWinner();
    });
});

// Show winner
const showWinner = (winner) => {
    msg.innerText = `🎉 Congratulations! Winner is ${winner}`;
    msg.style.display = "inline-block";
    newGameBtn.style.display = "inline-block";
    disableBoxes();
};

// Check for winner
const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if (pos1 === pos2 && pos2 === pos3) {
                console.log(`Winner: ${pos1}`);
                showWinner(pos1);
                return;
            }
        }
    }

    // Check for draw (all filled and no winner)
    let filled = [...boxes].every((box) => box.innerText !== "");
    if (filled) {
        msg.innerText = "😐 It's a Draw!";
        msg.style.background = "#dc3545"; // red for draw
        msg.style.display = "inline-block";
        newGameBtn.style.display = "inline-block";
    }
};

// Disable all boxes
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Enable & clear all boxes
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

// Reset/New Game
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msg.style.display = "none";
    newGameBtn.style.display = "none";
    msg.style.background = "#28a745"; // reset back to green
};

// Button events
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
