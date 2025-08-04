import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { ADD_TASK } from "../taskReducer";

function AddTask() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch({ type: ADD_TASK, payload: text });
      setText("");
    }
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddTask;
