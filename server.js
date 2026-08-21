import express from "express";
import cors from "cors";
import { PrismaClient } from "./prisma/generated/prisma/client.js";

const app = express();
// prisma v6
const prisma = new PrismaClient();

app.use(express.json());
app.use(cors());

// rota post
app.post("/usuarios", async (req, res) => {
  await prisma.user.create({
    data: {
      name: req.body.name,
      age: Number(req.body.age),
      email: req.body.email,
    },
  });

  res.status(201).json(req.body);
});

// rota get
app.get("/usuarios", async (req, res) => {
  const where = {};

  if (req.query.name) where.name = req.query.name;
  if (req.query.email) where.email = req.query.email;
  if (req.query.age) where.age = Number(req.query.age);

  const users = await prisma.user.findMany({ where });

  res.status(200).json(users);
});

// rota put
app.put("/usuarios/:id", async (req, res) => {
  await prisma.user.update({
    where: {
      id: req.params.id,
    },
    data: {
      name: req.body.name,
      age: req.body.age,
      email: req.body.email,
    },
  });

  res.status(201).json(req.body);
});

// rota delete
app.delete("/usuarios/:id", async (req, res) => {
  await prisma.user.delete({
    where: {
      id: req.params.id,
    },
  });

  res.status(201).json({ message: "Usuário deletado com sucesso!" });
});

app.listen(3000);

