require('dotenv').config();
const app = require("./app.js")

const PORT = process.env.PORT  || 5001

app.listen(PORT,()=>{
    console.log(`Server is listening at PORT : ${PORT}`)
})