import { Request, Response } from "express";
import { prisma } from "../../config/prisma";

export default {


  list: async (request: Request, response: Response) => {
    const users = await prisma.aluno.findMany({
      include: { cursos: true }
    });
    return response.status(200).json(users);
  },

  create: async (request: Request, response: Response) => {
    const { nome, email, idade, cpf } = request.body;

    const user = await prisma.aluno.create({
      data: {
        nome,
        email,
        cpf,
        idade
      },
    });

    return response.status(201).json(user);
  },


  getById: async (request: Request, response: Response) => {
    const { id } = request.params;

    const user = await prisma.aluno.findUnique({
      where: {
        id: Number(id),
      },
      include: { cursos: true }
    });

    return response.status(200).json(user);
  },


  update: async (request: Request, response: Response) => {
    const { id } = request.params;
    const { nome, email, idade, cpf } = request.body;

    const user = await prisma.aluno.update({
      where: {
        id: Number(id),
      },
      data: {
        nome,
        email,
        cpf,
        idade
      },
    });

    return response.status(200).json(user);
  },

  delete: async (request: Request, response: Response) => {
    const { id } = request.params;

    const user = await prisma.aluno.delete({
      where: {
        id: Number(id),
      },
    });

    return response.status(200).json(user);
  },

};