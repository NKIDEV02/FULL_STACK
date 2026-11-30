
import express, { Request, Response} from 'express';

import { connection } from './database/connection';
import categoryRoutes from './routes/category.routes';
import tagRoutes from './routes/tag.routes';
import postRoutes from './routes/post.routes';
import commentRoutes from './routes/comment.routes';
import authRoutes from './routes/auth.routes';
import logger from './shared/logger.util';
import { category } from './models/category';
import cors from 'cors';
//import path from 'node:path';


// Affichage de l'interface Admin
const app = express();
const port = process.env.PORT || 3000;


// le navigateur bloque la réponse à cause d'une règle de sécurité appelée CORS (Cross-Origin Resource Sharing).
// configuration du serveur pour qu'il accepte les requêtes venant de http://localhost:4200.
app.use(cors());


app.use(express.json());
app.use(express.urlencoded({extended: true}));


// handle error with Express.js 
app.get('/', async(req: Request, res: Response) =>{
  
  // @ts-ignore 
  await category.findAll();
  res.send('hello-world')

} )



app.use('/api/categories', categoryRoutes); 
app.use('/api/tags', tagRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);

// Authentication client
app.use('/api/auth', authRoutes)

// change the error message for the client 
app.use((err: Error, req: Request, res: Response, next: any) =>{
  logger.error({
    message:err.message, stack: err.stack
  });

  res.status(500).send('Something went wrong');
})



app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`)
});


// in Terminal then node and now this command :
// console.log(require("crypto").randomBytes(64).toString("base64"));







// Synchronisation du Backend au BD
async function startServer() {
  try {
    // Établit la connexion et synchronise les modèles avec la base de données
    await connection.authenticate();
    console.log(' Confection à MySQL réussie !');

    //pour la production
    

    // force: false évite de supprimer vos données à chaque redémarrage
    // force: false n'applique pas les changements de colonnes
    //await connection.sync({ force: false }); 
    //console.log(' Les tables ont été synchronisées avec succès.');


   // alter: true pour le développement et Migration pour la production

   // alter: true va modifier les tables existantes pour ajouter les nouvelles colonnes
   await connection.sync({ alter: true });
   console.log(' Les tables ont été synchronisées et mises à jour avec succès.');



// force: true va supprimer l'ancienne table cassée et recréer la nouvelle proprement
//await connection.sync({ force: true });
//console.log(' Les tables ont été recréées proprement !');



    
    // Votre code pour démarrer Express ou votre serveur ici...
    
  } catch (error) {
    console.error(' Impossible de se connecter à la base de données :', error);
  }
}

startServer();
