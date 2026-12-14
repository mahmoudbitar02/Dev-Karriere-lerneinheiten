import type { Board, Task } from "@/types/board.type";
import { saveBoard } from "@/lib/api";

type BoardDetailAction =
  | {
      type: "UPDATE_BOARD_NAME";
      data: string;
    }
  | {
      type: "ADD_TASK" | "DELETE_TASK" | "UPDATE_TASK";
      data: Task;
    }
  | {
      type: "UPDATE_TASK_STATUS";
      data: { id: string; newColumn: "ToDo" | "Progress" | "Done" };
    }
  | {
      type: "UPDATE_TASK_STATUS";
      data: {
        id: String;
        newColumn: "ToDo" | "Progress" | "Done";
      };
    }
  | {
      type: "SET_BOARD";
      data: Board | undefined;
    };

export function useBoardDetailReducer(prevState: Board | undefined, action: BoardDetailAction) {
  let newState = prevState;

  switch (action.type) {
    case "SET_BOARD": {
      newState = action.data;
      break;
    }
    case "UPDATE_BOARD_NAME": {
      newState = { ...prevState, title: action.data };
      break;
    }
    case "ADD_TASK": {
      newState = { ...prevState, tasks: [...prevState.tasks, action.data] };
      break;
    }
    case "DELETE_TASK": {
      newState = { ...prevState };
      const newTasks = prevState.tasks.filter((task) => task.id !== action.data.id);
      newState.tasks = newTasks;
      break;
    }
    case "UPDATE_TASK": {
      newState = { ...prevState };
      const updatedTasks = prevState.tasks.map((task) => {
        if (task.id === action.data.id) {
          return action.data;
        } else {
          return task;
        }
      });
      newState.tasks = updatedTasks;
      break;
    }
    case "UPDATE_TASK_STATUS": {
      newState = { ...prevState };
      const updatedTasks = prevState.tasks.map((task) => {
        if (task.id === action.data.id) {
          task.column = action.data.newColumn;
        }
        return task;
      });
      newState.tasks = updatedTasks;
      break;
    }
    case "UPDATE_TASK_STATUS": {
      newState = { ...prevState };
      const updatedTasks = prevState.tasks.map((task) => {
        if (task.id === action.data.id) {
          task.column = action.data.newColumn;
        }
        return task;
      });
      newState.tasks = updatedTasks;
      break;
    }
  }
  // saveBoard(newState);
  return newState;
}
