// 1. Game State Setup
const boardElement = document.getElementById("chessboard");
let selectedSquare = null; // To track the currently selected square element

// Unicode mapping for chess pieces
const PIECES = {
  R: "♜",
  N: "♞",
  B: "♝",
  Q: "♛",
  K: "♚",
  P: "♟", // Black pieces
  r: "♖",
  n: "♘",
  b: "♗",
  q: "♕",
  k: "♔",
  p: "♙", // White pieces
};

// Initial Board State (Standard FEN notation ke jaisa)
// Uppercase = Black, Lowercase = White, '.' = Empty
let boardState = [
  ["R", "N", "B", "Q", "K", "B", "N", "R"],
  ["P", "P", "P", "P", "P", "P", "P", "P"],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  ["p", "p", "p", "p", "p", "p", "p", "p"],
  ["r", "n", "b", "q", "k", "b", "n", "r"],
];

// 2. Render Board Function
function renderBoard() {
  boardElement.innerHTML = ""; // Clear the board first

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      // Create a square element
      const square = document.createElement("div");

      // Calculate square color based on position
      const color = (row + col) % 2 === 0 ? "light" : "dark";
      square.classList.add("square", color);

      // Set square ID for easy identification (e.g., 'sq-0-0', 'sq-7-7')
      square.id = `sq-${row}-${col}`;

      // Add piece if present
      const pieceCode = boardState[row][col];
      if (pieceCode !== ".") {
        const pieceElement = document.createElement("span");
        pieceElement.classList.add("piece");
        // Determine color class for styling
        pieceElement.classList.add(
          pieceCode === pieceCode.toUpperCase() ? "black-piece" : "white-piece"
        );
        pieceElement.innerHTML = PIECES[pieceCode];
        square.appendChild(pieceElement);
      }

      // Add click listener
      square.addEventListener("click", handleSquareClick);

      boardElement.appendChild(square);
    }
  }
}

// 3. Movement Logic
function handleSquareClick(event) {
  // Get the square element (either the clicked div or its parent)
  const square = event.currentTarget;
  const [_, rowStr, colStr] = square.id.split("-");
  const row = parseInt(rowStr);
  const col = parseInt(colStr);
  const pieceCode = boardState[row][col];

  // Scenario 1: No piece is currently selected
  if (!selectedSquare) {
    // Only allow selection if a piece is present on the clicked square
    if (pieceCode !== ".") {
      selectedSquare = square;
      selectedSquare.classList.add("selected");
      // TODO: Highlight possible valid moves here
    }
  }

  // Scenario 2: A piece is already selected, and we click the same piece (Deselect)
  else if (selectedSquare === square) {
    selectedSquare.classList.remove("selected");
    // TODO: Remove move highlights here
    selectedSquare = null;
  }

  // Scenario 3: A piece is selected, and we click a new square (Attempt to Move/Capture)
  else {
    // Get the position of the selected piece
    const [_, oldRowStr, oldColStr] = selectedSquare.id.split("-");
    const oldRow = parseInt(oldRowStr);
    const oldCol = parseInt(oldColStr);

    const pieceToMove = boardState[oldRow][oldCol];

    // --- Core Chess Logic Goes Here ---

    // 1. TODO: Add **VALIDATION LOGIC** here (e.g., Can a pawn move 2 steps? Is this a legal move for a knight? Is the path blocked?)
    // if (!isValidMove(pieceToMove, oldRow, oldCol, row, col, boardState)) {
    //     alert("Invalid move for this piece!");
    //     return;
    // }

    // --- Simple Movement Execution (Ignoring Validation for now) ---

    // Update the board state array
    boardState[row][col] = pieceToMove; // Move/Capture
    boardState[oldRow][oldCol] = "."; // Clear the old square

    // Deselect and re-render the board
    selectedSquare.classList.remove("selected");
    selectedSquare = null;
    // TODO: Remove move highlights before re-rendering

    renderBoard(); // Update the visual board

    // 2. TODO: Add **CHECK/CHECKMATE LOGIC** here after the move
  }
}

// 4. Initialize the Game
renderBoard();
