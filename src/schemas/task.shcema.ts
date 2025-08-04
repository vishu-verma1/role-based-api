import { z } from "zod";

export const createTaskSchema = z.object({
    name: z.string().min(2, 'Task name must be 2 character long').max(30, ' Task name must not be longer than 30 characters'),
    description: z.string().min(10,'Description must be minmum of 10 characters').max(200,'description must not be longer than 200 characters')
})