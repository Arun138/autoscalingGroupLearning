import express from 'express'

const app = express()

app.get('/',(req,res)=>{
    res.send("System is up and running")
})

app.get('/signup',(req,res)=>{
    res.send("This is signup page")
})

app.listen(3000)