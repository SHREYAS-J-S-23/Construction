const express= require('express');
const app=express();
require('dotenv').config();
const connect=require('./DB/Config')
const Router=require('./Routes/Projectroutes')
const ServiceRouter=require('./Routes/Serviceroutes')
const ContactRouter=require('./Routes/Contactroutes')
const PORT=process.env.PORT || 1000;

app.use(express.json());
app.use('/api/v1/',Router);
app.use('/api/v1/',ServiceRouter);
app.use('/api/v1/contact',ContactRouter);
const Start =async()=>{
    try{
        await connect(process.env.MONGO_URI)
     app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
    }
catch(err)
{
    console.log('error in satrting the server',err);
}
}

Start()