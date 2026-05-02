"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { getBoard, addColumn, addTask, deleteTask, moveTask, deleteColumn } from "../../actions";

export default function BoardPage() {
  const params = useParams();
  const boardId = Number(params.id);
  const [board, setBoard] = useState<any>(null);

  useEffect(() => {
    async function loadBoard() {
      const allBoards = await getBoard();
      const thisBoard = allBoards.find((b: any) => Number(b.id) === boardId);
      if (thisBoard) setBoard(thisBoard);
      else setBoard({ title: "", columns: [] });
    }
    loadBoard();
  }, [boardId]);

  if (!board) return <div className="align-middle justify-center text-2xl">Loading...</div>;

  async function addList() {
    const title = prompt("List name: ");
    if (!title) return;

    const newList = await addColumn(boardId, title);
    const newColumns = board.columns ? board.columns.slice() : [];
    newColumns.push(newList);
    setBoard({ title: board.title, columns: newColumns });
  }

  async function addNewTask(list: any) {
    const title = prompt("Task name: ");
    if (!title) return;

    const listId = Number(list.id);
    const newTask = await addTask(title, listId);

    const newColumns: any[] = [];
    for (let i = 0; i < (board.columns || []).length; i++) {
      const c = board.columns[i];
      if (Number(c.id) === listId) {
        const newTasks = c.tasks ? c.tasks.slice() : [];
        newTasks.push(newTask);
        newColumns.push({ id: c.id, title: c.title, tasks: newTasks });
      } else {
        newColumns.push(c);
      }
    }
    setBoard({ title: board.title, columns: newColumns });
  }

  async function removeTask(list: any, taskId: number) {
    const tId = Number(taskId);
    await deleteTask(tId);

    const newColumns: any[] = [];
    for (let i = 0; i < (board.columns || []).length; i++) {
      const c = board.columns[i];
      if (Number(c.id) === Number(list.id)) {
        const newTasks = (c.tasks || []).filter((t: any) => Number(t.id) !== tId);
        newColumns.push({ id: c.id, title: c.title, tasks: newTasks });
      } else {
        newColumns.push(c);
      }
    }
    setBoard({ title: board.title, columns: newColumns });
  }

  async function moveTask1(taskId: number, columnName: string) {
    const movedTask = await moveTask(taskId, columnName);
    if (!movedTask) return;

    const updatedColumns: any[] = [];
    for (let i = 0; i < (board.columns || []).length; i++) {
      const column = board.columns[i];
      let tasks: any[] = [];

      if (column.tasks) {
        for (let j = 0; j < column.tasks.length; j++) {
          const task = column.tasks[j];
          if (task.id !== taskId) tasks.push(task);
        }
      }

      if (column.title === columnName) tasks.push(movedTask);

      updatedColumns.push({ id: column.id, title: column.title, tasks: tasks });
    }

    setBoard({ title: board.title, columns: updatedColumns });
  }

  async function removeList(listId: number) {
    await deleteColumn(listId);
    const newColumns = (board.columns || []).filter((c: any) => Number(c.id) !== listId);
    setBoard({ title: board.title, columns: newColumns });
  }

  return (
    <div
      className="min-h-screen p-10 bg-cover bg-center"
      style={{ backgroundImage: "url('/bg2.jpg')" }}
    >
      <div className="p-10">
        <h2 className="text-2xl text-white font-bold mb-2 pb-2">Board: {board.title}</h2>

        <div className="flex justify-center mb-6">
          <button
            className="px-6 py-3 mb-3 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={addList}
          >
            Add List
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {(board.columns || []).map((col: any) => (
            <div key={col.id} className="bg-gray-200 rounded-lg p-6 pr-2 pl-2 py-2">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">{col.title}</h3>
                <button
                  className="px-2 bg-red-500 text-white rounded hover:bg-red-600"
                  onClick={() => removeList(col.id)}
                >
                  Delete
                </button>
              </div>

              {(col.tasks || []).map((task: any) => (
                <div
                  key={task.id}
                  className="bg-white rounded p-2 mb-2 flex justify-between overflow-x-auto"
                >
                  {task.title}
                  <div className="flex gap-2">
                    <button
                      className="px-2 bg-red-500 text-white rounded hover:bg-red-600"
                      onClick={() => removeTask(col, task.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="px-2 bg-green-500 text-white rounded hover:bg-green-600"
                      onClick={() =>
                        moveTask1(task.id, prompt("Move to list name (case sensitive): ") as string)
                      }
                    >
                      Move
                    </button>
                  </div>
                </div>
              ))}

              <button
                className="mt-2 w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={() => addNewTask(col)}
              >
                Add Task
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
