const studentControllers = require('../controllers/student');
const express = require('express');
const router = express.Router();

router('/add',studentControllers.addEntries);
router('/',studentControllers.getEntries);

module.exports = router;