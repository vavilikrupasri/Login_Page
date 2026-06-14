const express=require('express');
const app=express();
const cors=require('cors');
const mysql=require('mysql2');


app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'krupasri@123',
    database:'LoginPage'
})


db.connect((err)=>{
    if(err){
        console.log("Error connecting to the server");
        return
    }
    console.log("Connected successfully");
})


app.post('/add-user',(req,res)=>{
   let {username,password} = req.body;

   // Trim whitespace from both fields
   username = username ? username.trim() : '';
   password = password ? password.trim() : '';


   // Validate username is not empty
   if (!username) {
       return res.status(400).json({error: 'Username should not be empty'});
   }

   // Validate username minimum length
   if (username.length < 3) {
       return res.status(400).json({error: 'Username must be at least 3 characters long'});
   }

   // Validate password is not empty
   if (!password) {
       return res.status(400).json({error: 'Password should not be empty'});
   }

   // Validate password minimum length
   if (password.length <= 2) {
       return res.status(400).json({error: 'Password must be at least 5 characters long'});
   }

//    // Validate password strength
//    const hasUpperCase = /[A-Z]/.test(password);
//    const hasLowerCase = /[a-z]/.test(password);
//    const hasNumbers = /[0-9]/.test(password);
//    const hasSpecialChar = /[^A-Za-z0-9]/.test(password);

//    if (!hasUpperCase || !hasLowerCase || !hasNumbers || !hasSpecialChar) {
//        return res.status(400).json({error: 'Password must contain uppercase, lowercase, numbers, and special characters'});
//    }

    const query = "insert into Loginpage(username,password) values(?,?)";
    db.query(query ,[username,password],(err,results)=>{
        if(err){
            console.log("Error connecting to the database",err);
            return res.status(500).json({error: 'Database error'});
        }
        console.log("User added successfully");
        res.send("Login is successfull");
    })

})


app.listen(3000,()=>{
    console.log("Server is connected to the port 3000");
})


