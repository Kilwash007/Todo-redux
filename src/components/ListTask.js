import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { SET_FILTER } from "../taskReducer";
import Task from "./Task";

function ListTask() {
  const { tasks, filter } = useSelector((state) => state);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (filter === "DONE") return task.isDone;
    if (filter === "NOT_DONE") return !task.isDone;
    return true;
  });

  return (
    <div>
      <div>
        <button onClick={() => dispatch({ type: SET_FILTER, payload: "ALL" })}>
          All
        </button>
        <button onClick={() => dispatch({ type: SET_FILTER, payload: "DONE" })}>
          Done
        </button>
        <button
          onClick={() => dispatch({ type: SET_FILTER, payload: "NOT_DONE" })}
        >
          Not Done
        </button>
      </div>
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;
