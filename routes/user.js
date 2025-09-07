const express = require("express");
const {handleGetAllUsers, handlegetUserById, handleUpdateById, handleDeleteById, handleCreateNewUser  } = require("../controllers/user")

const router = express.Router();

router.get("/", handleGetAllUsers).post(handleCreateNewUser);
   

router
    .route("/:id")
    .get(handlegetUserById)
    .patch(handleUpdateById)
    .delete(handleDeleteById);



//////   This is altered in the above line of code shortcut

// router.patch("/api/users/:id", (req, res) => {
//   // Todo - Edit the user with id 1
//   return res.json({ status: "pending" });
// });

// router.delete("/api/users/:id", (req, res) => {
//   // Todo - delete the user with id 1
//   return res.json({ status: "pending" });
// });



router.post("/", handleCreateNewUser);

module.exports = router;