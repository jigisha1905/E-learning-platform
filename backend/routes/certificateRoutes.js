const express = require("express");
const router = express.Router();

const {
  generateCertificate
} = require("../controllers/certificateController");

// POST → generate certificate
router.post("/generate", generateCertificate);

module.exports = router;