import { z } from "zod";

export const taskSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters").max(100, "Title must be at most 100 characters"),
});
