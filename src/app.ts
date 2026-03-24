import express from 'express';
import cours from 'cors';
import routes from './routes';

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cours());


app.use(routes);



export default app;
