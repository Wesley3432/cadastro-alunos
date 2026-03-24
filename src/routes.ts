import { Router } from 'express';
import AlunosController from './controllers/aluno';
import CursosController from './controllers/cursos';

const routes = Router();

routes.get("/", (request, response) => {
  response.status(200).json({ success: true });
});



routes.get("/alunos", AlunosController.list);
routes.get("/alunos/:id", AlunosController.getById);
routes.post("/alunos", AlunosController.create);
routes.put("/alunos/:id", AlunosController.update);
routes.delete("/alunos/:id", AlunosController.delete);



routes.get("/cursos", CursosController.list);
routes.get("/cursos/:id", CursosController.getById);
routes.post("/cursos", CursosController.create);
routes.put("/cursos/:id", CursosController.update);
routes.delete("/cursos/:id", CursosController.delete);



routes.post("/matricular", CursosController.matricular);
routes.post("/desmatricular", CursosController.desmatricular);


export default routes;