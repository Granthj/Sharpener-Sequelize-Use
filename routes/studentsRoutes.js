const studentControllers = require('../controllers/student');
const express = require('express');
const router = express.Router();

router.post('/add',studentControllers.addEntries);
router.post('/addCourse',studentControllers.studentHasManyCourseEnrolled);
router.post('/addDepartment',studentControllers.addDepartment);
router.post('/link',studentControllers.studentManyToManyDepartment);
router.get('/',studentControllers.getEntries);
router.delete('/delete/:id',studentControllers.deleteEntries);
router.put('/update/:id',studentControllers.updateEntries);

module.exports = router;