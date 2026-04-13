import z from "zod";

export const paramsIdSchema = z.object({
  params: z.object({
    id: z.coerce
      .number({
        error: "L'identifiant doit être un nombre",
      })
      .int({
        error: "L'identifiant doit être un entier",
      }),
  }),
});

export const zoneIdSchema = z.object({
  body: z.object({
    zoneId: z
      .number({
        error: "zoneId doit être un nombre",
      })
      .int({
        error: "zoneId doit être un entier",
      }),
  }),
});
