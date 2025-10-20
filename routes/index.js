const express =  require("express");
const app = express();
const router=express.Router();
const UserController = require("../Controller/UserController");
const BillingController = require("../Controller/BillingController")

router.post("/userCreate", UserController.createData);
router.get("/userRead", UserController.readData);
router.delete("/userDelete/:id", UserController.deleteData);
router.put("/userUpdate/:id", UserController.updateData);
router.post("/billingCreate", BillingController.create);
router.get("/billingRead", BillingController.read);
router.delete("/billingDelete/:_id", BillingController.delete);

module.exports = router;
