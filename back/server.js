const express = require('express');
const app = express();
const dotenv=require('dotenv')
const bodyparser=require('body-parser')
const cors=require('cors');
const jwt =require('jsonwebtoken');
const bcrypt= require('bcrypt')
dotenv.config()
app.use(cors());
app.use(bodyparser.json())
const port=process.env.PORT;
const Connect =require('./Connect.js')


app.get('/', async(req, res) => {
   const data=req.query;
    const collection = await Connect('Test');
    const findResult = await collection.findOne({email:data.email});
      res.json(findResult);

});
app.get('/doctor_rep', async(req, res) => {
    const data=req.query;
  const collection = await Connect('Test');
    const findResult = await collection.find({}).toArray();
       res.json(findResult);

});

app.get('/comment', async(req, res) => {
  const data=req.query;
  const collection = await Connect('login');
    const findResult = await collection.findOne({email:data.email});   
    if(!findResult) res.json(false);
    else res.json(findResult.posts);
});

app.post('/comment', async(req, res) => {
  const data=req.query
  const comment=req.body;
const collection = await Connect('login');
const collection2 =await Connect('Post');
const item_push={
  post: comment,
  like: [],
  comment: []
}
const findpost = await collection2.findOneAndUpdate({email:data.email},{$push:{posts:item_push}}); 
  if(findpost) await collection.findOneAndUpdate({email:data.email},{$push:{posts:item_push}});
  else{
    let userpost = {
      name: data.name,
      email: data.email,
      posts: [
          {
              post: comment,
              like: [],
              comment: []
          }
      ]
  };
  
     await collection2.insertOne(userpost);
     await collection.findOneAndUpdate({email:data.email},{$push:{posts:item_push}});
  } 
});

app.post('/like', async (req, res) => {
  const user = req.query;
  const account = req.body;
  const collection =  await Connect('login');
  const collection2 = await Connect('Post');
     await collection2.findOneAndUpdate(
      { email: account.email, "posts.post.heading": account.post.heading },
       {$set:{ "posts.$.like": account.like }} 
    );
  
    let arr = await collection.findOne({
      email: user.email,
      liked:  [account.email, account.post.heading] 
    });
   
    if (arr) {
      await collection.findOneAndUpdate(
        { email: user.email },
        { $pull: { liked: [account.email, account.post.heading] } }
      );
    } else {
      await collection.findOneAndUpdate(
        { email: user.email },
        { $push: { liked: [account.email, account.post.heading] } }
      );
    }
});

app.post('/comment/delete', async(req, res) => {
  const {email}=req.query;
  const data=req.body;  
 const collection =  await Connect('login');
  const collection2 = await Connect('Post');
    const findResult = await collection.findOne({email:email}); 
 let newdata=await findResult.posts.filter(item => {     
        return item.post.heading!=data.post.heading&&item.post.content!=data.post.content;
    });   
  
    await collection.findOneAndUpdate({email:email},{$set:{posts:newdata}});
    await collection2.findOneAndUpdate({email:email},{$set:{posts:newdata}});
 
});
app.get("/all_posts",async(req,res)=>{
  const collection = await Connect('Post');
  const test_data=await collection.find({}).toArray();
  res.json(test_data);
})
app.get("/user_post",async(req,res)=>{
  let data=req.query;
  const collection = await Connect('Post');
  const test_data=await collection.findOne({email:data.email,name:data.name})
  res.json([test_data]);
})

app.get('/login', async(req, res) => {

const collection = await Connect('login');
  const findResult = await collection.findOne({name:req.query.username}); 
 if(!findResult) res.json(false);
 bcrypt.compare(req.query.pass,findResult.password,(err,result)=>{
       if(result){
        res.json(findResult);
       }else{
        res.json(false);
       }
 })
});


app.post('/signup', async(req, res) => {
  const detail=req.body
  const collection = await Connect('login');
let check=await collection.findOne({email:detail.email});
if(check) res.json({suscess:false,reason:'email already exist'});
 bcrypt.genSalt(10,async(err,salt)=>{
      bcrypt.hash(detail.password,salt,async(err,hash)=>{
      let user ={
        name: detail.name,
        email: detail.email,
        city:  detail.city,
        phone_number:  detail.phone_number,
        address:  detail.address,
        age:  detail.age,
        alternate_number:  detail.alternate_number,
        password: hash,
        posts: [] ,
        liked:[],
        commented:[]
      }
      
      const findResult = await collection.insertOne(user);
   

      })
})
res.send({suscess:true});
});


app.post('/contact-us', async(req, res) => {
  const detail=req.body
  const collection = await Connect('enquiry');
  const findResult = await collection.insertOne(detail);
res.send({suscess:true});
});

app.get("/all_test_data",async(req,res)=>{
  const collection = await Connect('all_lab_test');
  const test_data=await collection.find({}).toArray();
  res.json(test_data);
})



app.post('/', async(req, res) => {
    const detail=req.body;
    const test_detail=detail.test[0];
    const collection = await Connect('Test');
    const check = await collection.findOneAndUpdate({email:detail.email},{$push:{test:test_detail}},{ returnOriginal: false });
   if(!check){
      const add=await collection.insertOne(detail);
   }
  res.send({suscess:true});
});

app.delete('/', async(req, res) => {
    const detail=req.body
    const collection = await Connect('Test');
    const findResult = await collection.deleteOne(detail);
  res.send({suscess:true});
});


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
})
