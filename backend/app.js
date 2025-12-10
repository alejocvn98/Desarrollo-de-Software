import express from "express";
import cors from "cors";
import sequelize from "./data/bd.js";
import evento from "./modelo/evento.js";
import { Op } from "sequelize";   

const port = 3000;
const app = express();

app.use(cors());
app.use(express.json());

// GET con filtro por NOMBRE (coincidencia parcial)
app.get("/api/eventos", async (req, res) => {
  try {
    const { filtro } = req.query;
    console.log("Filtro recibido:", filtro);  

    let where = {};

    if (filtro && filtro.trim() !== "") {
      where = {
        nombre: {
          [Op.like]: `%${filtro}%`,
        },
      };
    }

    const eventos = await evento.findAll({ where });
    return res.json(eventos);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ error: "Error al obtener los eventos" });
  }
});

// POST crear evento
app.post("/api/eventos", async (req, res) => {
  try {
    const { nombre, lugar, fecha, enlace } = req.body;
    const nuevoEvento = await evento.create({
      nombre,
      lugar,
      fecha,
      enlace,
    });
    return res.status(201).json(nuevoEvento);
  } catch (error) {
    console.error("Error al crear el evento:", error);
    return res
      .status(500)
      .json({ error: "Error al crear el evento" });
  }
});

app.listen(port, async () => {
  await sequelize.sync();
  console.log("Base de datos conectada");
  console.log(`Servidor escuchando en http://localhost:${port}`);
});

app.delete("/api/eventos/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await evento.destroy({ where: { id } });
    return res.json({ mensaje: "Evento eliminado" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error al eliminar" });
  }
});

app.put("/api/eventos/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await evento.update(req.body, { where: { id } });
    return res.json({ mensaje: "Evento actualizado" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error al actualizar" });
  }
});


