import z from "zod";
import { paramsIdSchema } from "./paramsSchema.js";

const observationBodySchema = z.object({
  quantity: z
    .number({
      error: (issue) =>
        issue.input === undefined
          ? "La quantité est requise"
          : "La quantité doit être un nombre",
    })
    .int({
      error: "La quantité doit être un entier",
    })
    .min(1, {
      error: "La quantité doit être au moins 1",
    }),

  notes: z
    .string({
      error: "Les notes doivent être une chaîne de caractères",
    })
    .optional(),

  observedAt: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "La date d'observation est requise"
          : "La date d'observation doit être une chaîne valide",
    })
    .refine((data) => !isNaN(Date.parse(data)), {
      error: "La date d'observation doit être une date valide",
    })
    .refine(
      (data) => {
        const date = new Date(data);
        return date <= new Date();
      },
      {
        error: "La date d'observation ne peut pas être dans le futur",
      },
    ),

  speciesId: z
    .number({
      error: (issue) =>
        issue.input === undefined
          ? "L'identifiant de l'espèce est requis"
          : "L'identifiant de l'espèce doit être un nombre",
    })
    .int({
      error: "L'identifiant de l'espèce doit être un entier",
    }),

  zoneId: z
    .number({
      error: (issue) =>
        issue.input === undefined
          ? "L'identifiant de la zone est requis"
          : "L'identifiant de la zone doit être un nombre",
    })
    .int({
      error: "L'identifiant de la zone doit être un entier",
    }),
});

export const createObservationSchema = z.object({
  body: observationBodySchema,
});

export const getAllObservationsSchema = z.object({
  query: z.object({
    zoneId: z.coerce.number().int().optional(),
    speciesId: z.coerce.number().int().optional(),
    page: z.coerce.number().int().min(1).optional(),
    perPage: z.coerce.number().int().min(1).max(100).optional(),
  }),
});

export const updateObservationSchema = z.object({
  params: paramsIdSchema.shape.params,

  body: observationBodySchema.partial(),
});
