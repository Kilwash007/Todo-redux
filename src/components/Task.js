import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { TOGGLE_TASK, EDIT_TASK } from "../taskReducer";

function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleSave = () => {
    dispatch({
      type: EDIT_TASK,
      payload: { id: task.id, newDescription: newDesc },
    });
    setIsEditing(false);
  };

  return (
    <div>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch({ type: TOGGLE_TASK, payload: task.id })}
      />
      {isEditing ? (
        <>
          <input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <span style={{ textDecoration: task.isDone ? "line-through" : "none" }}>
          {task.description}
        </span>
      )}
      {!isEditing && <button onClick={() => setIsEditing(true)}>Edit</button>}
    </div>
  );
}

export default Task;
