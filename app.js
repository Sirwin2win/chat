const express = require('express')
const dotenv = require('dotenv').config()
const {Server} = require('socket.io')
const http = require('http')
const path = require('path')
const { Socket } = require('dgram')

const app = express()

const server = http.createServer(app)

const io = new Server(server)

app.use(express.static('public'))


app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','index.html'))
})
/*
io refers to all the user agents while socket refers to individual user

*/
// opens a connection , listening for who has joined
io.on('connection',(socket)=>{
    socket.on('user info',(name)=>{
        socket.user = name // we are attaching a custom user property to socket object
        console.log(`${socket.user} just joined`)
    })

    
// socket.on listens to "chat message"  from the client(browser) with msg info
    socket.on('chat message',(msg)=>{
        // brocast back the msg to all the logged in user
        let user = socket.user
        io.emit('chat message',user,msg)
    })
})

const port = process.env.PORT || 7000

server.listen(port,()=>{
    console.log(`http://localhost:${port}`)
})