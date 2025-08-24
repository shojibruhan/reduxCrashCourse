import React from "react";

const Stats = ({ totalCount }) => {
  return (
    <div className="bg-white flex flex-col items-center justify-center space-y-5 rounded shadow p-4 h-40">
      <div className="text-2xl font-semibold">Total Count: {totalCount}</div>
    </div>
  );
};

export default Stats;
