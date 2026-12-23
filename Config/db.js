const mongoose=require('mongoose')

const connectionString=process.env.connection_string

mongoose.connect(connectionString).then(res=>{
    console.log("MongoDB connected sucessfully");
    
}).catch(err=>{
    console.log("Connection failed",err);
    
})

