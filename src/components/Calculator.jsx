import { useState } from "react";

const buttons = [
  "C", "/", "*", "⌫",
  "7", "8", "9", "-",
  "4", "5", "6", "+",
  "1", "2", "3", "=",
  "0", ".", 
];

export default function Calculator() {
  const [value, setValue] = useState("");

  const handleClick = (btn) => {
    if (btn === "C") {
      setValue("");
    } else if (btn === "⌫") {
      setValue(value.slice(0, -1));
    } else if (btn === "=") {
      try {
        setValue(eval(value).toString());
      } catch {
        setValue("Error");
      }
    } else {
      setValue(value + btn);
    }
  };

  return (
    <div className="calculator">
        <h1 style={{color:"gray"}}>Calculator <span style={{fontSize:'10px'}}>SCT_WD_03</span></h1>
      <div className="display">{value || "0"}</div>

      <div className="buttons">
        {buttons.map((btn, i) => (
          <button
            key={i}
            className={btn === "=" ? "equal" : ""}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
