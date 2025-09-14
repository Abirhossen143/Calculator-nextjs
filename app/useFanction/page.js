"use client";

import React, { useState } from "react";

const Usefun = () => {
  const [result, setResult] = useState("");
  const [expression, setExpression] = useState("");

  const handleButtonclick = (value) => {
    if (value === "=") {
      try {
        const evalResult = eval(expression);
        setResult(evalResult);
        setExpression(evalResult);
      } catch (error) {
        setResult("Error");
      }
    } else if (value === "AC") {
      setResult("");
      setExpression("");
    } else if (value === "C") {
      setExpression(expression.slice(0, -1));
    } else {
      setExpression((prevExpre) => prevExpre + value);
    }
  };

  const button = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
    "=",
    "+",
    "(",
    ")",
    "AC",
    "C",
  ];
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <input
        className="w-full mb-2 text-3xl border-gray-400 focus:outline-none"
        value={expression}
        readOnly
        type="text"
      />
      <input
        type="text"
        className="w-full text-4xl font-bold mb-4 focus:outline"
        value={result}
        readOnly
      />
      <div className="grid grid-cols-4 gap-2">
        {button.map((btn) => (
          <button
            key={btn}
            onClick={() => handleButtonclick(btn)}
            className="text-4xl bg-gray-400 p-2 rounded-lg"
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Usefun;
