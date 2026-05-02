"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getBoard, addBoard, deleteBoard, deleteColumn } from "./actions";

export default function Page() {
  const [boards, setBoards] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    async function loadBoards() {
      const data = await getBoard();
      setBoards(data);
    }
    loadBoards();
  }, []);

  async function handleAddBoard() {
    const title = prompt("Enter board name");
    if (!title) return;

    const newBoard = await addBoard(title);
    setBoards([...boards, newBoard]);
  }

  async function handleDeleteBoard(id: number) {
    await deleteBoard(id);
    setBoards(boards.filter((b) => Number(b.id) !== id));
  }

  async function handleDeleteList(id: number) {
    await deleteColumn(id);
    setBoards(
      boards.map((board) => ({
        ...board,
        columns: (board.columns || []).filter(
          (col: any) => Number(col.id) !== id
        ),
      }))
    );
  }

  function openBoard(id: number) {
    router.push(`/board/${id}`);
  }

  return (
    <div
      className="min-h-screen p-10 bg-cover bg-center"
      style={{ backgroundImage: "url('/bg2.jpg')" }}
    >
      <div className="p-6">
        <div className="flex justify-center mb-6">
          <button
            className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={handleAddBoard}
          >
            Add Board
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {boards.map((board) => (
            <div
              key={board.id}
              className="p-12 bg-gray-200 rounded relative cursor-pointer hover:bg-gray-300"
            >
              <div
                className="text-5xl pl-18 pt-5"
                onClick={() => openBoard(board.id)}
              >
                {board.title}
              </div>
              <button
                className="relative left-60 top-10 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                onClick={() => handleDeleteBoard(board.id)}
              >
                Delete Board
              </button>
              <div className="mt-4">
                {(board.columns || []).map((col: any) => (
                  <div
                    key={col.id}
                    className="flex justify-between items-center bg-white p-2 rounded mb-2"
                  >
                    <span>{col.title}</span>
                    <button
                      className="px-2 bg-red-500 text-white rounded hover:bg-red-600"
                      onClick={() => handleDeleteList(col.id)}
                    >
                      Delete List
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
