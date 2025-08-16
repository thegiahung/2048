import React from "react";

type BoardProps = {
  board: (number | null)[][];
};

export function Board({board}: BoardProps) {
    return (
        <div className="board">
            {board.map((row, rowIndex) => (
                <div key={rowIndex} className="board-row">
                    {row.map((cell, colIndex) => (
                        <div key={colIndex} className={`tile value-${cell || 0}`}>
                            {cell || ""}
                        </div>
                    ))}
                </div>
            ))}
        </div>
        
    )
}