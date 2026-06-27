let turn = "O";
let total_turn = 0;

let winner = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let tictactoe = new Array(9).fill("E");

function checkWinner() {
  // It check the winner on every step by checking in the winner box

  for (let [index0, index1, index2] of winner) {
    // Pass three argument and check in the winner
    if (
      tictactoe[index0] != "E" &&
      tictactoe[index0] === tictactoe[index1] &&
      tictactoe[index1] === tictactoe[index2]
    )
      return 1;
  }

  return 0;
}

const board = document.querySelector(".board");

const printer = function (event)  {                                      // Add eventlistner on the board when we click      // console.log(event.target.id);
  console.log(event.target.id);                                              // select the target and store in the element
  if (tictactoe[event.target.id] === "E") {                                 // Agar kuch fill na kiye ho tabhi kuch likh sakte     if board is empty
    total_turn++;

    if (turn === "O") {       //Agar O ka turn hoga to
      event.target.innerHTML = "O"; // to board array me O dal dena hai

      tictactoe[event.target.id] = "O";
      if (checkWinner()) {
        // ye winner check kar rha hai
        document.getElementById("winingMessage").innerText = "Winner is O"; // p tag me winner show karna hai select kar k
        board.removeEventListener("click", printer);
        return;
      }
      turn = "X"; // agla turn X ko dena hai
    } else {
      // if the turn is of X
      event.target.innerHTML = "X"; // fill the board array with X on element.id index
      tictactoe[event.target.id] = "X";
      if (checkWinner()) {
        document.getElementById("winingMessage").innerTEXT = "Winner is X";
        board.removeEventListener("click", printer); // Remove the event listner of click if the winner is deceleared
        return;
      }
      turn = "O";
    }

    if (total_turn == 9) {
      document.getElementById("winingMessage").innerText = "The match is draw";
    }
  }
};


board.addEventListener("click", printer);

const Restart = document.getElementById("restartButton");

Restart.addEventListener("click", () => {
  turn = "O";
  const cell = document.getElementsByClassName("cell");

  Array.from(cell).forEach((element) => {
    element.innerHTML = "";
  });
  document.getElementById("winingMessage").innerText = "";
  total_turn = 0;
  tictactoe = new Array(9).fill("E");
  board.addEventListener("click", printer);
});
