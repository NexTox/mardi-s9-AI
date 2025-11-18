import { Router } from "express";
import * as pets from "../services/petsService.js";

const router = Router();

// GET /pets?limit=
router.get("/", (req, res) => {
  const limit = Number(req.query.limit ?? 100);
  const data = pets.list(limit);
  res.json(data);
});

// GET /pets/:id
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const pet = pets.getById(id);
  if (!pet) return res.status(404).json({ message: "Not found" });
  res.json(pet);
});

// POST /pets
router.post("/", (req, res) => {
  const { name, tag } = req.body;
  
  // Validation selon le schéma NewPet du petstore.yaml:
  // - name et tag sont required
  // - name et tag doivent être des strings
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ message: "Invalid input" });
  }
  
  if (!tag || typeof tag !== 'string' || tag.trim() === '') {
    return res.status(400).json({ message: "Invalid input" });
  }
  
  try {
    const newPet = pets.add({ name, tag });
    // Réponse 201 avec le schéma Pet (id, name, tag)
    res.status(201).json(newPet);
  } catch (error) {
    res.status(400).json({ message: "Invalid input" });
  }
});

export default router;
