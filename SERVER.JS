const express = require ('express');
const app = express();
const port = 3000;

app.use(express.json());

let tasks = [
    {
        id:1,
        name:'walk'
    },
    {

        id:2,
        name:'run'
    }
];

app.get('/tasks',(req,res)=>{
    res.send(tasks)
});
app.get('/tasks/:id',(req,res)=>{
    let task = tasks.find(t=>t.id===parseInt(req.params.id))
    res.send(task)
});
app.post('/tasks',(req,res)=>{
    const task= {
        id:tasks.length+1,
        name:req.body.name
    };
    tasks.push(task)
    res.send(tasks)
})

app.put('/tasks/:id',(req,res)=>{
    let task = tasks.find(t=>t.id===parseInt(req.params.id))
    console.log(task)
    task.name = req.body.name
    res.send(task)

})
app.delete('/tasks/:id',(req,res)=>{
    let task = tasks.find(t=>t.id===parseInt(req.params.id))
    const index = tasks.indexOf(task)

    tasks.splice(index,1)
    res.send(tasks)
})

app.listen(port,()=>console.log('listing on 3000'))

