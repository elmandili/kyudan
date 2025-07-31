import Final from '../models/final_model.js'
import express from 'express'

import { create, update, remove } from '../controllers/final_controller.js';
import multer from 'multer';

const upload = multer({storage: multer.memoryStorage()});


const route = express.Router();

route.post('/create',upload.fields([
    {name: "first_place_aikido", maxCount: 1},
    {name: "third_place_aikido", maxCount: 1},
    {name: "first_place_jodo", maxCount: 1},
    {name: "third_place_jodo", maxCount: 1},
    {name: "first_place_iaido", maxCount: 1},
    {name: "third_place_iaido", maxCount: 1},

]), create);
route.put('/update/:id', update);
route.delete('/remove/:id', remove);


export default route



