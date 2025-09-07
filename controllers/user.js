const User = require("../models/user")

async function handleGetAllUsers(req, res) {
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
}


async function handlegetUserById(req, res){
    const user = await User.fingById(req.params.id);
    if(!user) return res.status(404).json({error: "user not found"});
    return res.json(user);
}

async function handleUpdateById(req, res) {
    await User.findByIdAndUpdate(req.params.id, {lastName:"changed"})    
    return res.json({status: "Success"})
}

async function handleDeleteById(req, res) {
    await User.findByIdAndUpdate(req.params.id, {lastName:"changed"})    
    return res.json({status: "Success"})
}

async function handleCreateNewUser(req, res) {
    const body = req.body;

  if (
    !body ||
    !body.firstName ||
    !body.lastName ||
    !body.email ||
    !body.jobTitle ||
    !body.gender
  ) {
    return res.status(200).json({ msg: "All fields are required" });
  }

  const result  = await User.create({
    firstName: body.first_name,
    lastName: body.lastName,
    email: body.email,
    gender: body.gender,
    jobTitle: body.jobTitle,

  });
  console.log("result")
  
  return res.status(201).json({ msg: "User created successfully", id: result._id });
}

//Similarly we ll create a controlleer for all the routes function to handle ad will export it in the module

module.exports = {
    handleGetAllUsers,
    handlegetUserById,
    handleUpdateById,
    handleDeleteById,
    handleCreateNewUser,
}  