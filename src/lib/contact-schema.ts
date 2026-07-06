import { z } from "zod";

/**
 * Contact-form contract, shared by the client form and the API route so
 * validation can never drift between the two. Length caps keep abusive
 * payloads out of the mailbox and the serverless function cheap.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell me your name.").max(100),
  email: z
    .string()
    .trim()
    .email("That email doesn't look right.")
    .max(200),
  message: z
    .string()
    .trim()
    .min(10, "Say a little more — at least 10 characters.")
    .max(5000),
  /** Honeypot. Humans never see this field; anything in it means "bot".
      Deliberately lax here so a filled honeypot still passes validation —
      the API route then answers with a fake success instead of an error
      that would tip the bot off. */
  website: z.string().max(200).optional(),
  /** Cloudflare Turnstile response token (required when Turnstile is on). */
  turnstileToken: z.string().max(4096).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
