const express = require("express")
const cors = require("cors")
const app = express();
const usersRouter = require("./routes/usersRoute")



app.use(express.json())
app.use(cors())


app.use("/api/users",usersRouter)

app.get('/',(req,res)=>{
    res.status(200).json({message:"Hello from Backend"})
})

module.exports = app