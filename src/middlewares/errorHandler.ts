import { Request, Response, NextFunction } from "express";
import { Prisma } from "../generated/client.js";
import { ZodError } from "zod";

const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error(err);

  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Erreur de validation",
      errors: err.issues.map((issue) => {
        return {
          field: issue.path.join("."),
          message: issue.message,
        };
      }),
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case "P2025":
        return res.status(404).json({
          message: "Ressource introuvable",
        });

      case "P2002":
        return res.status(409).json({
          message: "Cette valeur existe déjà",
          field: err.meta?.target,
        });

      case "P2003":
        return res.status(400).json({
          message: "Relation invalide (clé étrangère)",
          field: err.meta?.field_name,
        });
    }
  }

  if (err instanceof Error) {
    return res.status(500).json({
      message: err.message,
    });
  }
  return res.status(500).json({
    message: "Erreur interne du serveur",
  });
};

export default errorHandler;
