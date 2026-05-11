const board = document.getElementById("board");
const message = document.getElementById("message");

const generateBtn =
    document.getElementById("generate-btn");

const checkBtn =
    document.getElementById("check-btn");

const solveBtn =
    document.getElementById("solve-btn");

let solution = [];
let puzzle = [];

function emptyBoard() {

    return Array.from(
        { length: 9 },
        () => Array(9).fill(0)
    );
}

function isSafe(board, row, col, num) {

    for (let x = 0; x < 9; x++) {

        if (
            board[row][x] === num ||
            board[x][col] === num
        ) {
            return false;
        }
    }

    let startRow = row - row % 3;
    let startCol = col - col % 3;

    for (let i = 0; i < 3; i++) {

        for (let j = 0; j < 3; j++) {

            if (
                board[i + startRow][j + startCol] === num
            ) {
                return false;
            }
        }
    }

    return true;
}

function solveBoard(board) {

    for (let row = 0; row < 9; row++) {

        for (let col = 0; col < 9; col++) {

            if (board[row][col] === 0) {

                let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];

                nums.sort(() => Math.random() - 0.5);

                for (let num of nums) {

                    if (isSafe(board, row, col, num)) {

                        board[row][col] = num;

                        if (solveBoard(board)) {
                            return true;
                        }

                        board[row][col] = 0;
                    }
                }

                return false;
            }
        }
    }

    return true;
}

function removeCells(board, difficulty) {

    let removed = 0;

    while (removed < difficulty) {

        let row =
            Math.floor(Math.random() * 9);

        let col =
            Math.floor(Math.random() * 9);

        if (board[row][col] !== 0) {

            board[row][col] = 0;

            removed++;
        }
    }
}

function renderBoard(data) {

    board.innerHTML = "";

    for (let row = 0; row < 9; row++) {

        for (let col = 0; col < 9; col++) {

            let input =
                document.createElement("input");

            input.type = "number";

            input.min = 1;
            input.max = 9;

            input.classList.add("cell");

            input.dataset.row = row;
            input.dataset.col = col;

            if (data[row][col] !== 0) {

                input.value = data[row][col];

                input.disabled = true;

                input.classList.add("fixed");

            } else {

                input.value = "";
            }

            board.appendChild(input);
        }
    }
}

function generatePuzzle() {

    message.textContent = "";

    let newBoard = emptyBoard();

    solveBoard(newBoard);

    solution =
        JSON.parse(JSON.stringify(newBoard));

    puzzle =
        JSON.parse(JSON.stringify(newBoard));

    let difficulty =
        parseInt(
            document.getElementById("difficulty").value
        );

    removeCells(puzzle, difficulty);

    renderBoard(puzzle);
}

function checkSolution() {

    let inputs =
        document.querySelectorAll(".cell");

    let correct = true;

    inputs.forEach(input => {

        let row =
            parseInt(input.dataset.row);

        let col =
            parseInt(input.dataset.col);

        let value =
            parseInt(input.value);

        input.style.backgroundColor = "";

        if (value !== solution[row][col]) {

            correct = false;

            if (!input.disabled) {

                input.style.backgroundColor =
                    "#fca5a5";
            }

        } else {

            if (!input.disabled) {

                input.style.backgroundColor =
                    "#86efac";
            }
        }
    });

    if (correct) {

        message.style.color = "green";

        message.textContent =
            "🎉 Correct Solution!";

    } else {

        message.style.color = "red";

        message.textContent =
            "❌ Wrong or Empty Cells!";
    }
}

function solvePuzzle() {

    let inputs =
        document.querySelectorAll(".cell");

    inputs.forEach(input => {

        let row =
            parseInt(input.dataset.row);

        let col =
            parseInt(input.dataset.col);

        input.value =
            solution[row][col];

        input.disabled = true;

        input.style.backgroundColor =
            "#d9f99d";
    });

    message.style.color = "blue";

    message.textContent =
        "✅ Full Solution Displayed!";
}

generateBtn.addEventListener(
    "click",
    generatePuzzle
);

checkBtn.addEventListener(
    "click",
    checkSolution
);

solveBtn.addEventListener(
    "click",
    solvePuzzle
);

generatePuzzle();