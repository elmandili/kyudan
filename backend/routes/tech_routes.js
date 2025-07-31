import express from 'express'
import { create, remove, update } from '../controllers/tech_controller.js';
import multer from 'multer'

const route = express.Router();
const upload = multer({storage: multer.memoryStorage()});

route.post('/create', upload.single("file"), create);
route.put('/update/:id', update)
route.delete('/remove/:id', remove);

export default route
