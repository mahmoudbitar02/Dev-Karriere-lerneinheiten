import type { Board } from "@/types/board.type";
import { saveBoards } from "@/lib/api";

type BoardsOverviewState = Board[];

type BoardsOverviewAction =
  | {
      type: "ADD" | "DELETE";
      data: Board;
    }
  | { type: "SET"; data: Board[] };

export default function useBoardOverviewReducer(prevState: BoardsOverviewState, action: BoardsOverviewAction) {
  let newState = prevState;
  switch (action.type) {
    case "ADD": {
      newState = [...prevState, action.data];
      saveBoards(newState);

      break;
    }
    case "DELETE":
      newState = prevState.filter((board) => board.id !== action.data.id);
      saveBoards(newState);
      break;

    case "SET":
      newState = action.data;
      break;

    default:
      break;
  }
  return newState;
}
