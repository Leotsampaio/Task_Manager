"use client";

import { useState } from "react";

import { api } from "~/trpc/react";

export default function HomePage() {
  const [title, setTitle] = useState("");

  const utils = api.useUtils();

  const { data: tasks } = api.task.getAll.useQuery();
  const toggleTask = api.task.toggle.useMutation({
  onSuccess: async () => {
    await utils.task.getAll.invalidate();
  },
});

  const createTask = api.task.create.useMutation({
    onSuccess: async () => {
      setTitle("");

      await utils.task.getAll.invalidate();
    },
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-950 text-white">
      <div className="w-full max-w-xl space-y-6 rounded-xl bg-gray-900 p-8">
        <h1 className="text-3xl font-bold">
          Task Manager
        </h1>

        <div className="flex gap-2">
          <input
            className="flex-1 rounded-lg bg-gray-800 p-3 outline-none"
            placeholder="Nova task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button
            className="rounded-lg bg-white px-4 py-2 text-black"
            onClick={() => {
              createTask.mutate({
                title,
              });
            }}
          >
            Criar
          </button>
        </div>

        <div className="space-y-2">
          {tasks?.map((task) => (
  <div
    key={task.id}
    className="flex items-center justify-between rounded-lg bg-gray-800 p-3"
  >
    <span
      className={
        task.completed
          ? "line-through text-gray-500"
          : ""
      }
    >
      {task.title}
    </span>

    <button
      className="rounded bg-white px-3 py-1 text-black"
      onClick={() => {
        toggleTask.mutate({
          id: task.id,
        });
      }}
    >
      {task.completed ? "Desfazer" : "Concluir"}
    </button>
  </div>
))}
        </div>
      </div>
    </main>
  );
}