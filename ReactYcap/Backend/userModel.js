const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/HopeFoundation")


const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

const querySchema = new mongoose.Schema({
  name:String,
  email:String,
  message:String
})

const Logged = mongoose.model("Logged", userSchema);
const query = mongoose.model("query",querySchema);

module.exports = { Logged,query };
