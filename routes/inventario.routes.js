import { Router } from "express";

const router = Router();

const TIPOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

let inventario = [
  {
    id: 1,
    nombre: "Pocion de vida",
    tipo: "CONSUMIBLE",
    cantidad: 5,
    valor: 50
  },
  {
    id: 2,
    nombre: "Espada de hierro",
    tipo: "ARMA",
    cantidad: 1,
    valor: 250
  },
  {
    id: 3,
    nombre: "Escudo de madera",
    tipo: "ARMADURA",
    cantidad: 1,
    valor: 100
  }
];

let siguienteId = 4;

router.get("/", (req, res) => {
  res.json(inventario);
});

router.post("/", (req, res) => {
  const { nombre, tipo, cantidad, valor } = req.body;

  if (!nombre) {
    return res.status(400).json({ mensaje: "El nombre es obligatorio" });
  }

  if (!TIPOS.includes(tipo)) {
    return res.status(400).json({ mensaje: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });
  }

  if (typeof cantidad !== "number" || cantidad <= 0) {
    return res.status(400).json({ mensaje: "La cantidad debe ser mayor a cero" });
  }

  if (typeof valor !== "number" || valor < 0) {
    return res.status(400).json({ mensaje: "El valor no puede ser negativo" });
  }

  const nuevoObjeto = {
    id: siguienteId++,
    nombre,
    tipo,
    cantidad,
    valor
  };

  inventario.push(nuevoObjeto);
  res.status(201).json(nuevoObjeto);
});

router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const objeto = inventario.find(o => o.id === id);

  if (!objeto) {
    return res.status(404).json({ mensaje: "Objeto no encontrado" });
  }

  if (objeto.cantidad === 0) {
    return res.status(400).json({ mensaje: "No se puede utilizar un objeto con cantidad cero" });
  }

  objeto.cantidad--;

  if (objeto.cantidad === 0) {
    inventario = inventario.filter(o => o.id !== id);
    return res.json({ mensaje: "Se utilizo la ultima unidad, el objeto se elimino del inventario", objeto });
  }

  res.json({ mensaje: "Objeto utilizado", objeto });
});

export default router;
