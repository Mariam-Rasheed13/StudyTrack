var express = require('express');
var router = express.Router();

// Import the Assignment model.
var Assignment = require('../models/Assignment');

// Display all assignments.
router.get('/', function(req, res, next) {
  Assignment.find()
    .sort({ dueDate: 1 })
    .then(function(assignments) {
      res.render('assignments/index', {
        title: 'Assignments',
        assignments: assignments
      });
    })
    .catch(function(error) {
      next(error);
    });
});

module.exports = router;