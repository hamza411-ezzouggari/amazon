import React, { useState } from "react";
import { useStateValue } from "./StateProvider";
import "./NumberMarocain.css";

function NumberMarocain() {
  const [{ pinnedPositions, selectedNumber }, dispatch] = useStateValue();
  const [inputNumber, setInputNumber] = useState("");

  const numbers = Array.from({ length: 100 }, (_, i) => i);

  const handleNumberSelect = (num) => {
    dispatch({
      type: "SET_SELECTED_NUMBER",
      number: num,
    });
    setInputNumber(num.toString());
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputNumber(val);
    if (val !== "" && !isNaN(val)) {
      const num = parseInt(val);
      if (num >= 0 && num <= 99) {
        dispatch({
          type: "SET_SELECTED_NUMBER",
          number: num,
        });
      }
    }
  };

  const togglePinPosition = (position) => {
    dispatch({
      type: "PIN_POSITION",
      position: position,
    });
  };

  const clearPinnedPositions = () => {
    dispatch({
      type: "CLEAR_PINNED_POSITIONS",
    });
  };

  return (
    <div className="numberMarocain">
      <h1>Number Marocain - Pinned Positions</h1>
      
      <div className="numberMarocain__controls">
        <div className="numberMarocain__inputSection">
          <label>Enter Number (0-99):</label>
          <input
            type="text"
            value={inputNumber}
            onChange={handleInputChange}
            placeholder="Enter number"
            maxLength={2}
          />
        </div>
        
        <div className="numberMarocain__selected">
          <span>Selected: </span>
          <strong>{selectedNumber !== null ? selectedNumber : "-"}</strong>
        </div>
        
        <div className="numberMarocain__pinnedInfo">
          <span>Pinned Positions: </span>
          <strong>{pinnedPositions.length > 0 ? pinnedPositions.join(", ") : "None"}</strong>
        </div>
        
        <button onClick={clearPinnedPositions} className="clearBtn">
          Clear All Pinned
        </button>
      </div>

      <div className="numberMarocain__grid">
        {numbers.map((num) => (
          <div
            key={num}
            className={`numberMarocain__cell ${
              pinnedPositions.includes(num) ? "pinned" : ""
            } ${selectedNumber === num ? "selected" : ""}`}
            onClick={() => handleNumberSelect(num)}
          >
            <span className="numberMarocain__cell-number">{num.toString().padStart(2, "0")}</span>
            <button
              className={`pinBtn ${pinnedPositions.includes(num) ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                togglePinPosition(num);
              }}
              title={pinnedPositions.includes(num) ? "Unpin" : "Pin"}
            >
              📌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NumberMarocain;
