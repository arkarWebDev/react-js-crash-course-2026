import { useState } from "react";
import Header from "./Header";

function StateTest() {
  const [point, setPoint] = useState(0);

  const increasePoint = () => {
    setPoint((prev) => {
      return prev + 1;
    });
  };

  const decreasePoint = () => {
    if (point === 0) return;
    setPoint(point - 1);
  };

  return (
    <div>
      <Header point={point} />
      <h2>Point - {point}</h2>
      <button onClick={increasePoint}>+</button>
      <button onClick={decreasePoint}>-</button>
    </div>
  );
}

export default StateTest;
