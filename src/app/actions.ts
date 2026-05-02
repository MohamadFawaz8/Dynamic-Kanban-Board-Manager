"use server";
import { prisma } from "../lib/prisma";
import { db } from "../lib/db";

export async function getBoard() {
  const board = await db.board.findMany({
    include: { columns: { include: { tasks: true } } },
  });
  return board;
}

export async function addBoard(title: string) {
  const newBoard = await db.board.create({
    data: { title },
  });
  return newBoard;
}

export async function deleteBoard(id: number) {
  return await db.board.delete({
    where: { id },
  });
}


export async function addTask(title: string, columnId: number) {
  const task = await prisma.task.create({
    data: { title, columnId },
  });
  return task;
}

export async function deleteTask(taskId: number) {
  return await prisma.task.delete({
    where: { id: taskId },
  });
}

export async function addColumn(boardId: number, title: string) {
  const column = await prisma.column.create({
    data: {
      title: title,
      boardId: boardId
    }
  });
  return column;
}


export async function moveTask(taskId: number, columnName: string) {
  const column = await prisma.column.findFirst({
    where: { title: columnName },
  });

  if (!column) throw new Error(`"${columnName}" not found`);

  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: { columnId: column.id },
  });

  return updatedTask;
}
export async function deleteColumn(id: number) {
  const removedColumn = await db.column.delete({
    where: { id },
  });
  return removedColumn;
}


