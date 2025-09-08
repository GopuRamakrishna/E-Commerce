const port =4000
const exp=require('express')
const app=exp();
const mongoose=require('mongoose')
const jwt=require('jsonwebtoken')
// const multer=require('multer')
// const path=require('path')
const cors=require('cors');
// const { type } = require('os');
app.use(exp.json())//req is passes through json
app.use(cors())//react will connect to express app at 4000 port
app.use(cors({
    origin: 'http://localhost:3000', // Frontend origin
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

//database connection with mongodb
// mongoose.connect("mongodb+srv://test1:<test1>@cluster1.7egwk.mongodb.net/e-commerce");
mongoose.connect("mongodb://localhost:27017/Test")
.then(()=>{
    app.listen(port,()=>{
         console.log("Server running on port"+port);
         console.log("connection is succeded");
     })
})
.catch(err=>console.log("Error ocurred"+err))

//creating a scema
const addschema=new mongoose.Schema({
  id:{
    type:Number,
    required:true
  },
  name:{
    type:String,
    required:true
  },
  image:{
    type:String,
    required:true
  },
  category:{
    type:String,
    required:true
  },
  new_price:{
    type:Number,
    required:true
  },
  old_price:{
    type:Number,
    required:true
  },
  date:{
    type:Date,
    default:Date.now
  },
  available:{
    type:Boolean,
    default:true
  }
})
//creating a model for the schema
const Product=mongoose.model('Product',addschema)



//api creation
//creating api for getting all products
app.get("/allproducts",async(req,res)=>{
    try{
      const users=await Product.find()
   res.json({message:"successfully exp",payLoad:users});
    }catch(err){
 console.log(err);
    }
})

//posting to the database
app.post('/addproduct',async(req,res)=>{
  try{
    const ex=await Product.find();
    console.log(ex);
    let ide;
    if(ex.length>0){
      const last_array=ex.slice(-1)[0];
      ide=last_array.id+1;
    }else{
      ide=1
    }
  const prod={
    id:ide,
    name:req.body.name,
    image:req.body.image,
    category:req.body.category,
    new_price:req.body.new_price,
    old_price:req.body.old_price
  };
  const product=new Product(prod)
  await product.save();
  console.log(prod);
  res.json({message:"successfully uploaded",payLoad:prod})
  }
  catch(err){
    res.send({message:"error",error:err})
  }
})


//creating api for delete
app.post('/removeproduct',async(req,res)=>{
  await Product.findOneAndDelete({id:req.body.id})
  console.log("removed")
  res.json({
    success:true,
    name:req.body.name
  })
})

//user's schema 
const userShcema=new mongoose.Schema({
  name:{
    type:String,
  },
  email:{
    type:String,
    unique:true
  },
  password:{
    type:String
  },
  cartData:{
    type:Object,
  },
  date:{
    type:Date,
    default:Date.now
  }
})
const Users=mongoose.model('Luser',userShcema); 

//creating end for getting all users
app.get('/getDetails',async(req,res)=>{
  let allUsers=await Users.find();
  if(allUsers){
    res.json({message:"all users",payLoad:allUsers});
    return;
  }
  res.send({Success:"false",errors:"error occurred"})
})



//creating end point 
// app.post('/signup',async(req,res)=>{
//   try{
//     let check=await Users.findOne({email:req.body.email})
//     if(check){
//       return res.status(400).json({success:false,error:"existing user found"})
//     }
//     let cart={};
//   for(let i=0;i<300;i++){
//     cart[i]=0;
//   }
//   const user=new Users({
//     name:req.body.name,
//     email:req.body.email,
//     password:req.body.password,
//     cartData:cart
//   })
//   console.log(user);
//   await user.save();
//   const data={
//     user:{
//       id:user.id
//     }
//   }
//   const token=jwt.sign(data,'secret_ecom');
//   res.json({success:true,token:token})
//   }catch(err){
//      res.send({message:"error ocuured",error:err})
//   }
// })

app.post('/signup', async (req, res) => {
  try {
    if (!req.body.email || !req.body.name || !req.body.password) {
      return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    let check = await Users.findOne({ email: req.body.email });
    if (check) {
      return res.status(400).json({ success: false, error: "Existing user found" });
    }

    let cart = {};
    for (let i = 0; i < 300; i++) {
      cart[i] = 0;
    }

    const user = new Users({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      cartData: cart
    });

    console.log(user);
    await user.save();

    const data = {
      user: {
        id: user.id
      }
    };
    const token = jwt.sign(data, 'secret_ecom');
    res.json({ success: true, token: token });
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: "Error occurred", error: err });
  }
});


// creating end point for user login
app.post('/login',async(req,res)=>{
  let user=await Users.findOne({email:req.body.email})
  if(user){
      const passCompare=req.body.password===user.password;
      if(passCompare){
        const data={
          user:{
            id:user.id
          }
        }
        const token=jwt.sign(data,'secret_ecom');
        res.json({success:true,token:token})
      }else{
        res.json({success:false,errors:"wrong password"});

      }
  }
  else{
    res.json({sucess:false,errors:"wrong email id"})
  }
})

//creating middleware to fetch user
const fetchUser=async(req,res,next)=>{
   const token=req.header('auth-token');
   if(!token){
    res.status(401).send({message:"please authenticate using valid token"})
   }
   try{
       const data=jwt.verify(token,'secret-ecom');
       req.user=data.user;
       next();
   }catch(err){
    res.send({message:err})
   }
}

// adding endpoint for  adding products to cartdata
app.get('/addtocart',fetchUser,async(req,res)=>{
  console.log("added",req.body.itemId);
  let userData=await Users.findOne({_id:req.user.id})
  userData.cartData[req.body.itemId]+=1;
  await Users.findByIdAndUpdate({_id:req.body.itemId},{cartData:userData.cartData})
  res.send({message:"added to cart"})
})
//create end point for new collection and popular in womens using api at 8:30:00 hrs

app.post('/removeuser',async(req,res)=>{
  try{
   let user=await Users.findByIdAndDelete({_id:req.body._id})
   if(user){
    res.send({message:"user deleted",payLoad:user})
   }
   res.send({message:"user not deleted",payLoad:null})
  }catch(err){
    res.send({message:err})
  }

})

//endpoint to remove in products in cartdata 
app.post('/removefromcart',fetchUser,async(req,res)=>{
  console.log("removed",req.body.itemId);
  let userData=await Users.findOne({_id:req.user.id})
  if(userData.cartData[req.body.itemId]>0){
  userData.cartData[req.body.itemId]-=1;
  await Users.findByIdAndUpdate({_id:req.user.id},{cartData:userData.cartData})
  res.send({message:"cart updated"})
}
res.semd({message:"cart not updated"})
})






// const express = require('express');
// const mongoose = require('mongoose');
// const jwt = require('jsonwebtoken');
// const cors = require('cors');

// const app = express();
// const port = 4000;

// // Middleware
// app.use(express.json());
// app.use(cors());

// // MongoDB Connection
// mongoose.connect("mongodb://localhost:27017/Test")
//     .then(() => {
//         app.listen(port, () => {
//             console.log("Server running on port " + port);
//             console.log("Connection to MongoDB succeeded");
//         });
//     })
//     .catch(err => console.error("Error occurred:", err));

// // Product Schema & Model
// const productSchema = new mongoose.Schema({
//     id: { type: Number, required: true },
//     name: { type: String, required: true },
//     image: { type: String, required: true },
//     category: { type: String, required: true },
//     new_price: { type: Number, required: true },
//     old_price: { type: Number, required: true },
//     date: { type: Date, default: Date.now },
//     available: { type: Boolean, default: true },
// });

// const Product = mongoose.model('Product', productSchema);

// // User Schema & Model
// const userSchema = new mongoose.Schema({
//     name: { type: String },
//     email: { type: String, unique: true },
//     password: { type: String },
//     cartData: { type: Object },
//     date: { type: Date, default: Date.now },
// });

// const User = mongoose.model('User', userSchema);

// // API Endpoints
// app.post('/signup', async (req, res) => {
//     try {
//         const { username, email, password } = req.body;
//         if (!username || !email || !password) {
//             return res.status(400).json({ success: false, error: "All fields are required" });
//         }
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ success: false, error: "User already exists" });
//         }
//         let cart = {};
//         for (let i = 0; i < 300; i++) cart[i] = 0;

//         const newUser = new User({ name: username, email, password, cartData: cart });
//         await newUser.save();

//         const token = jwt.sign({ id: newUser.id }, 'secret_ecom');
//         res.json({ success: true, token });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ success: false, error: "Server error" });
//     }
// });

// app.post('/login', async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         if (!email || !password) {
//             return res.status(400).json({ success: false, error: "All fields are required" });
//         }
//         const user = await User.findOne({ email });
//         if (!user || user.password !== password) {
//             return res.status(401).json({ success: false, error: "Invalid email or password" });
//         }

//         const token = jwt.sign({ id: user.id }, 'secret_ecom');
//         res.json({ success: true, token });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ success: false, error: "Server error" });
//     }
// });