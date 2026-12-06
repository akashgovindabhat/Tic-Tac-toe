import { useState } from "react";
import "C:/Users/pc/Desktop/Programming/reactcourse/my-app/src/App.css";

const initialBoard = () => Array(9).fill(null);
function checkWinner(board) {
    const lines =[
        [0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]
    ]
    for(const [a,b,c] of lines){
        if (board[a] === board[b] && board[a]===board[c] && board[a]) {
         return board[a];
        }
    }
    return null;
}
function TicTacToe() {
  const [board, setBoard] = useState(initialBoard());
  const [xIsNext, setxIsNext] = useState(true);
  const winner = checkWinner(board);
  const canDraw = !winner && board.every(cell=>cell!==null);
  let status;
  if (winner) status=`Winner: ${winner}!`;
  else if(canDraw)  status = "Draw.";
  else status = `Player turn ${xIsNext ? "X":"O"}`
    function OnClickHandle(i) {
        if (board[i]|| winner) return;
        const next = [...board];
        next[i] = xIsNext ? "X":"O";
        setBoard(next);
        setxIsNext(!xIsNext);
    }
  return(
    <div className="game">
      <div className="status">
        {status}
        <button onClick={()=> {setBoard(initialBoard); setxIsNext(true);}}>Reset</button>
      </div>
      <div className="board">
        {
        board.map((cell,index)=>{
          return(
            <button className="cell" key={index} onClick={()=>OnClickHandle(index)}>
              {cell}
            </button>
          );
        } )}
        </div>
    </div>
  );
}
export default TicTacToe