import React from "react";

const Button = (props) => {
  return (
    <>
      <button className="btn bg-blue-600 px-3 py-2.5 rounded-r-md text-white ml-0.5 hover:bg-blue-700 cursor-pointer" onClick={props.onClick}>
        {props.value}
      </button>
    </>
  );
}
export default Button;