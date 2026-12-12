import type { Board } from "../types/board.type";
import supabase from "./db";

const LOCAL_STORAGE_BOARDS_KEY = "boards";

export async function getBoards(): Promise<Board[]> {
  const { data: boards, error } = await supabase.from("boards").select("*,tasks(*)");
  if (error) {
    console.error("Error fetching boards:", error);
    return [];
  }
  console.log("Fetched boards:", boards);
  return boards;
}

export function getBoardsFromLocalStorage(): Board[] {
  const boardsStringified = localStorage.getItem(LOCAL_STORAGE_BOARDS_KEY) ?? "";
  if (boardsStringified) {
    const boards: Board[] = JSON.parse(boardsStringified) ?? [];
    return boards;
  }
  return [];
}

export function getBoardById(id: string): Board | undefined {
  const boards = getBoards();
  return boards.find((board) => board.id === id);
}

export function saveBoards(boards: Board[]): void {
  localStorage.setItem(LOCAL_STORAGE_BOARDS_KEY, JSON.stringify(boards));
}

export function saveBoard(board: Board): void {
  const boards = getBoards();
  const updatedBoards = boards.map((b) => (b.id === board.id ? board : b));
  saveBoards(updatedBoards);
}
