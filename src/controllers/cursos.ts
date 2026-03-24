import { Request, Response } from "express";
import { prisma } from "../../config/prisma";

export default {

  list: async (request: Request, response: Response) => {
    const cursos = await prisma.cursos.findMany({
      include: { aluno: true }
    });

    return response.status(200).json(cursos);
  },

  create: async (request: Request, response: Response) => {
    const { nome, descricao } = request.body;

    const curso = await prisma.cursos.create({
      data: {
        nome,
        descricao
      },
    });

    return response.status(201).json(curso);
  },

  getById: async (request: Request, response: Response) => {
    const { id } = request.params;

    const curso = await prisma.cursos.findUnique({
      where: {
        id: Number(id),
      },
      include: { aluno: true }
    });

    return response.status(200).json(curso);
  },


  update: async (request: Request, response: Response) => {
    const { id } = request.params;
    const { nome, descricao } = request.body;

    const curso = await prisma.cursos.update({
      where: {
        id: Number(id),
      },
      data: {
        nome,
        descricao
      },
    });

    return response.status(200).json(curso);
  },


  delete: async (request: Request, response: Response) => {
    const { id } = request.params;

    await prisma.cursos.delete({
      where: {
        id: Number(id),
      },
    });

    return response.status(200).json({ message: "Curso deletado" });
  },

matricular: async (request: Request, response: Response) => {
  const { alunoId, cursoId } = request.body;

  const matricula = await prisma.matricula.create({
    data: {
      alunoId: Number(alunoId),
      cursoId: Number(cursoId)
    }
  });

  return response.status(201).json(matricula);
},


desmatricular: async (request: Request, response: Response) => {
  const { alunoId, cursoId } = request.body;

  const matricula = await prisma.matricula.delete({
    where: {
      alunoId_cursoId: {
        alunoId: Number(alunoId),
        cursoId: Number(cursoId)
      }
    }
  });

  return response.status(200).json(matricula);
}

};