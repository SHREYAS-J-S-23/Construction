const express = require("express");

const router = express.Router();

const {
  createContact,
} = require("../Controllers/Contactcontroller");

router.post("/", createContact);

module.exports = router;