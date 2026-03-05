const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// ➕ Ajouter une tâche
router.post("/", async (req, res) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({ message: "Le titre est obligatoire" });
    }

    const task = await Task.create({
      title: req.body.title,
      completed: req.body.completed || false,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 📄 Récupérer toutes les tâches
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🔄 Mettre à jour une tâche
router.put("/:id", async (req, res) =>{
    try{
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators: true }
        );

        if(!task){
            return res.status(404).json({message:"tache non trouvée"});
        }

        res.json(task);
    }catch(error){
        res.status(400).json({message: error.message});
    }
});
// 🔎 Récupérer une tâche par ID
router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Tâche non trouvée" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ❌ Supprimer une tâche
router.delete("/:id", async (req, res) => {
    try{
        const task = await Task.findByIdAndDelete(req.params.id);

        if(!task){
            return res.status(404).json({message:"Tache non trouvée"});
        
        }
        res.json({message: "Tache supprimée avec succès"});
    }catch (error){
        res.status(500).json({message: error.message});
    }
});

module.exports = router;
