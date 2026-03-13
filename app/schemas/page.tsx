import { z } from "zod";

export const NewQuoteSchema = z.object({
  author: z
    .string()
    .trim()
    .min(2, { message: "Author name must be at least 2 characters long." })
    .max(50),
  quote: z
    .string()
    .trim()
    .min(2, { message: "Quote text must be at least 2 characters long." })
    .max(300),
});
