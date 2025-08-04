import final_model from "../models/final_model.js";
import tech_model from "../models/tech_model.js";
import express from 'express'

const route = express.Router();

route.get('/', async (req,res) => {
    res.render('home');
})

// ADMIN ROUTING
route.get('/admin', async (req,res)=> {
    res.redirect('/admin/techniques');
})

route.get('/admin/techniques', (reeq,res)=>{
    res.render('admin/techniques');
})

route.get('/admin/finals', async(req,res)=>{
    const finals = await final_model.find();
    res.render('admin/finals', {finals});
})

// AIKDO TEACHING
route.get('/aikido', async (req,res) => {
    const techniques = await tech_model.find();
    res.render('aikido', {techniques});
})

route.get('/aikido/:level', async (req,res)=>{
    const level = req.params.level
    const techniques = await tech_model.find({level: level})
    res.render('techniques', {level, category: "aikido", techniques})
})

route.get('/aikido/:level/:title', async(req,res)=> {
    const level = req.params.level;
    const title = req.params.title;

    const technique = await tech_model.findOne({level: level, title: title});

    res.render('tech', {technique});
})

// JODO TEACHING
route.get('/jodo', async (req,res) => {
    const techniques = await tech_model.find();
    res.render('jodo', {techniques});
})

route.get('/jodo/:level', async (req,res)=>{
    const level = req.params.level
    const techniques = await tech_model.find({level: level, category: "jodo"})
    res.render('techniques', {level, category: "jodo", techniques})
})

route.get('/jodo/:level/:title', async(req,res)=> {
    const level = req.params.level;
    const title = req.params.title;

    const technique = await tech_model.findOne({level: level, title: title});

    res.render('tech', {technique});
})

// IAIDO TEACHING
route.get('/iaido', async (req,res) => {
    const techniques = await tech_model.find();
    res.render('iaido', {techniques});
})

route.get('/iaido/:level', async (req,res)=>{
    const level = req.params.level
    const techniques = await tech_model.find({level: level})
    res.render('techniques', {level, category: "iaido", techniques})
})

route.get('/iaido/:level/:title', async(req,res)=> {
    const level = req.params.level;
    const title = req.params.title;

    const technique = await tech_model.findOne({level: level, title: title});

    res.render('tech', {technique});
})



// FINALS 
route.get('/finals', async (req,res)=>{
    const finals = await final_model.find();
    res.render("finals", {finals, final: null});
})

route.get('/finals/:name/:date', async (req,res)=>{
    const name = req.params.name;
    const date = req.params.date;

    const final = await final_model.findOne({competition_name: name});
    console.log(final)
    res.render("finals", {finals: null, final})
})


export default route;