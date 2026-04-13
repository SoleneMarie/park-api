import z from "zod";
import { paramsIdSchema } from "./paramsSchema.js";

const zoneTypes = [
  "vallée",
  "forêt",
  "lac",
  "sommet",
  "prairie",
  "glacier",
] as const;

const zoneBodySchema = z.object({
  name: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Le nom est requis"
          : "Le nom doit être une chaîne de caractères",
    })
    .min(2, {
      error: "Le nom doit contenir au moins 2 caractères",
    }),

  type: z.enum(zoneTypes, {
    error: (issue) =>
      issue.input === undefined
        ? "Le type est requis"
        : "Le type doit être une valeur valide (vallée, forêt, lac, sommet, prairie, glacier)",
  }),

  altitude: z
    .number({
      error: "L'altitude doit être un nombre",
    })
    .int({
      error: "L'altitude doit être un entier",
    })
    .min(0, {
      error: "L'altitude doit être un nombre positif",
    })
    .optional(),

  description: z
    .string({
      error: "La description doit être une chaîne de caractères",
    })
    .optional(),

  species: z
    .array(
      z
        .number({
          error: "Chaque id d'espèce doit être un nombre",
        })
        .int({
          error: "Chaque id d'espèce doit être un entier",
        }),
      {
        error: (issue) =>
          issue.input === undefined
            ? "Les espèces sont requises"
            : "Les espèces doivent être un tableau",
      },
    )
    .min(1, {
      error: "Au moins une espèce est requise",
    }),
});

export const createZoneSchema = z.object({
  body: zoneBodySchema,
});

export const updateZoneSchema = z.object({
  params: paramsIdSchema.shape.params,
  body: zoneBodySchema.partial(),
});
