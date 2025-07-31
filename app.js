import express from 'express'
import ejs from 'ejs'
import path from 'path'
import { fileURLToPath } from 'url';
import mongoose from './backend/configs/mongoose_config.js';
import tech_route from './backend/routes/tech_routes.js'
import final_route from './backend/routes/final_routes.js';
import tech_model from './backend/models/tech_model.js';
import final_model from './backend/models/final_model.js';
import pages_routes from './backend/routes/pages_routes.js'


const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static('public'))



// app.get('/admin', async (req,res) => {
//     const techniques = await tech_model.find();
//     res.render('admin', {techniques});
// })

app.use('/', pages_routes)
app.use('/api/technique', tech_route);
app.use('/api/final', final_route);







app.listen(port, ()=> {
    console.log(`server is listening to http://localhost:${port}`)
})