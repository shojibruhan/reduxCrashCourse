import React from "react";
import Button from "./Button";
import Count from "./Count";

const Counter = ({ count, onIncrement, onDecrement }) => {
  return (
    <div className="bg-white flex flex-col items-center justify-center space-y-5 rounded shadow p-4 h-auto">
      <Count count={count} />
      <div className="flex space-x-3">
        <Button handler={onIncrement}>Increment</Button>
        <Button type={"danger"} handler={onDecrement}>
          Decrement
        </Button>
      </div>
    </div>
  );
};

export default Counter;
