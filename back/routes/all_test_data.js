const express = require('express');
const router=express.Router();
const { MongoClient } = require('mongodb');
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'LifeMedLab';
router.get("/all_test_data",async(req,res)=>{
    await client.connect();
    const db=client.db(dbName);
    const collection=db.collection('all_lab_test');
    const test_data=await collection.find({}).toArray();
    res.json(test_data);
  })
  module.exports = router;
  