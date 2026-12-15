import { z } from "zod";

export const faqSchema = z.strictObject({
    card_codes: z
        .array(z.string())
        .optional()
        .describe("Codes of cards relevant to the question."),
    citation: z
        .string()
        .optional()
        .describe(
            "Citation code identifying the source document version. (e.g. faq-1.9 or grimoire-1.0)",
        ),
    cycles: z
        .array(z.string())
        .optional()
        .describe("Codes of cycles relevant to the question."),
    date: z.iso
        .date()
        .nullish()
        .describe(
            "Date of the FAQ in YYYY-MM-DD format, set for rules form answers.",
        ),
    question: z.string().describe("Question addressed by the ruling."),
    ruling: z.string().describe("Answer to the question."),
    scenario_codes: z
        .array(z.string())
        .optional()
        .describe("Codes of scenarios relevant to the question."),
    type: z
        .enum(["faq", "rules-form"])
        .describe("Identifies an FAQ or a rules form answer."),
});

export type Faq = z.infer<typeof faqSchema>;
