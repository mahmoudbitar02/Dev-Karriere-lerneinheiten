import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Check, Pencil, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BoardColumn from "./components/BoardColumn";
import type { Board, Task, UpdateBoard, UpdateTask, CreateTask } from "@/types/board.type";
import { useReducer } from "react";
import { deleteTask, getBoardById, insertTask, updateBoard, updateTask } from "@/lib/api";
import { useBoardDetailReducer } from "@/hooks/boardDetailReducer";
import TaskDialog from "./components/TaskDialog";

function BoardDetail() {
  const [draggedColumn, setDraggedColumn] = useState<string | null>(null);
  const { id } = useParams();
  const [isEditBoardName, setIsEditBoardName] = useState(false);
  const [boardName, setBoardName] = useState("");
  const [board, dispatchBoard] = useReducer(useBoardDetailReducer, undefined);

  async function fetchBoard() {
    const board = await getBoardById(id ?? "");
    dispatchBoard({ type: "SET_BOARD", data: board });
  }

  useEffect(() => {
    fetchBoard();
  }, []);

  const [isEditTaskDialogOpen, setIsEditTaskDialogOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | undefined>();
  if (!board) {
    return <div>Loading...</div>;
  }

  async function handleAddTask(task: CreateTask) {
    try {
      const insertedTask = await insertTask({ ...task, boardid: board?.id ?? "" });
      if (insertedTask) {
        dispatchBoard({ type: "ADD_TASK", data: insertedTask });
      }
    } catch (error) {
      console.error("Error adding task:", error);
    }
  }

  async function handleDeleteTask(task: Task) {
    try {
      await deleteTask(task.id);
    } catch (error) {
      console.error("Error deleting task:", error);
    }
    dispatchBoard({ type: "DELETE_TASK", data: task });
  }

  async function handleUpdateTaskStatus(id: string, newColumn: "ToDo" | "Progress" | "Done") {
    try {
      await updateTask(id, { column: newColumn });
    } catch (error) {
      console.error("Error updating task status:", error);
    }
    dispatchBoard({ type: "UPDATE_TASK_STATUS", data: { id, newColumn } });
  }

  function handleEditTask(task: Task) {
    setIsEditTaskDialogOpen(true);
    setEditTask(task);
  }

  async function handleUpdateTask(task: UpdateTask) {
    try {
      const updatedTask = await updateTask(editTask?.id ?? "", task);
      if (updatedTask) {
        dispatchBoard({ type: "UPDATE_TASK", data: updatedTask });
      }
    } catch (error) {
      console.error("Error updating task:", error);
    }
  }

  function handleEditBoardTitle() {
    setIsEditBoardName(true);
    setBoardName(board?.title ?? "");
  }

  async function handleSubmitEditBoardTitle() {
    if (!board) return;
    const updatedBoard = await updateBoard(board.id, { title: boardName });
    if (updatedBoard) {
      dispatchBoard({ type: "UPDATE_BOARD_NAME", data: boardName });
      setIsEditBoardName(false);
    }
  }

  function renderBoardDetailHeader() {
    if (isEditBoardName) {
      return (
        <>
          <Input value={boardName} onChange={(event) => setBoardName(event.target.value)} className="w-96" />
          <Button variant="ghost" size="icon-lg" onClick={handleSubmitEditBoardTitle}>
            <Check className="size-5" />
          </Button>
          <Button variant="ghost" size="icon-lg" onClick={() => setIsEditBoardName(false)}>
            <X className="size-5" />
          </Button>
        </>
      );
    } else {
      return (
        <>
          <h1 className="text-2xl font-bold">{board?.title}</h1>
          <Button variant="ghost" size="icon-lg" onClick={handleEditBoardTitle}>
            <Pencil className="size-4" />
          </Button>
        </>
      );
    }
  }

  return (
    <div className="container">
      <div className="flex flex-row gap-2 items-center">
        <Link to={"/boards"}>
          <Button variant="ghost" size="icon-lg">
            <ArrowLeft className="size-5" />
          </Button>
        </Link>
        {renderBoardDetailHeader()}
      </div>
      <TaskDialog
        key={editTask?.id ?? String(Math.random())}
        open={isEditTaskDialogOpen}
        handleOpenChange={setIsEditTaskDialogOpen}
        onSubmitUpdate={handleUpdateTask}
        task={
          editTask ?? {
            id: "",
            title: "",
            description: "",
            column: "ToDo",
            deadline: null,
            assignedTo: null,
            boardid: board?.id ?? "",
            created_at: new Date().toISOString(),
          }
        }
        title="Task bearbeiten"
        description="Ändere die Details der Aufgabe."
      />
      <div className="grid grid-cols-3 gap-4 mt-8">
        <BoardColumn
          onDeleteTask={handleDeleteTask}
          onAddTask={handleAddTask}
          title="ToDo"
          tasks={board.tasks.filter((task) => task.column === "ToDo")}
          draggedColumn={draggedColumn}
          setDraggedColumn={setDraggedColumn}
          handleEditTask={handleEditTask}
          onUpdateTaskStatus={handleUpdateTaskStatus}
        />
        <BoardColumn
          onDeleteTask={handleDeleteTask}
          onAddTask={handleAddTask}
          title="Progress"
          tasks={board.tasks.filter((task) => task.column === "Progress")}
          draggedColumn={draggedColumn}
          setDraggedColumn={setDraggedColumn}
          handleEditTask={handleEditTask}
          onUpdateTaskStatus={handleUpdateTaskStatus}
        />
        <BoardColumn
          onDeleteTask={handleDeleteTask}
          onAddTask={handleAddTask}
          title="Done"
          tasks={board.tasks.filter((task) => task.column === "Done")}
          draggedColumn={draggedColumn}
          setDraggedColumn={setDraggedColumn}
          handleEditTask={handleEditTask}
          onUpdateTaskStatus={handleUpdateTaskStatus}
        />
      </div>
    </div>
  );
}

export default BoardDetail;
