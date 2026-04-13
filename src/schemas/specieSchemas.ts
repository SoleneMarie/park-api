import z from "zod";
import { paramsIdSchema } from "./paramsSchema.js";

const speciesTypes = [
  "amphibien",
  "oiseau",
  "mammifère",
  "reptile",
  "poisson",
  "insecte",
  "mollusque",
  "crustacé",
  "arachnide",
  "plante",
  "champignon",
] as const;

const protectionStatuses = ["LC", "NT", "VU", "EN", "CR"] as const;

const speciesBodySchema = z.object({
  commonName: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Le nom commun est requis"
          : "Le nom commun doit être une chaîne de caractères",
    })
    .min(2, {
      error: "Le nom commun doit contenir au moins 2 caractères",
    }),

  scientificName: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Le nom scientifique est requis"
          : "Le nom scientifique doit être une chaîne de caractères",
    })
    .min(2, {
      error: "Le nom scientifique doit contenir au moins 2 caractères",
    }),

  type: z.enum(speciesTypes, {
    error: (issue) =>
      issue.input === undefined
        ? "Le type est requis"
        : "Le type doit être une valeur valide (amphibien, oiseau, mammifère, reptile, poisson, insecte, mollusque, crustacé, arachnide, plante, champignon)",
  }),

  protectionStatus: z.enum(protectionStatuses, {
    error: (issue) =>
      issue.input === undefined
        ? "Le statut de protection est requis"
        : "Le statut de protection doit être une valeur valide (LC, NT, VU, EN, CR)",
  }),

  description: z
    .string({
      error: "La description doit être une chaîne de caractères",
    })
    .optional(),

  zones: z
    .array(
      z
        .number({
          error: "Chaque zoneId doit être un nombre",
        })
        .int({
          error: "Chaque zoneId doit être un entier",
        }),
      {
        error: (issue) =>
          issue.input === undefined
            ? "Les zones sont requises"
            : "zones doit être un tableau",
      },
    )
    .min(1, {
      error: "Au moins une zone doit être associée",
    }),
});

export const createSpeciesSchema = z.object({
  body: speciesBodySchema,
});

export const getAllSpeciesSchema = z.object({
  query: z.object({
    type: z.enum(speciesTypes).optional(),
    status: z.enum(protectionStatuses).optional(),
    search: z.string().optional(),
  }),
});

export const updateSpeciesSchema = z.object({
  params: paramsIdSchema.shape.params,
  body: speciesBodySchema.partial(),
});
