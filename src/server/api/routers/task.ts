import { z } from "zod";

import {
  createTRPCRouter,
  publicProcedure,
} from "~/server/api/trpc";

export const taskRouter = createTRPCRouter({
  create: publicProcedure
    .input(
      z.object({
        title: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.task.create({
        data: {
          title: input.title,
        },
      });
    }),

  getAll: publicProcedure.query(({ ctx }) => {
    return ctx.db.task.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }),
  
  toggle: publicProcedure
  .input(
    z.object({
      id: z.string(),
    }),
  )
  .mutation(async ({ ctx, input }) => {
    const task = await ctx.db.task.findUnique({
      where: {
        id: input.id,
      },
    });

    if (!task) {
      throw new Error("Task não encontrada");
    }

    return ctx.db.task.update({
      where: {
        id: input.id,
      },
      data: {
        completed: !task.completed,
      },
    });
  })
});

