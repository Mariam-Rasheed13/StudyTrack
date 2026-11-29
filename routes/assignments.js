var express = require('express');
var router = express.Router();

// Import the Assignment model.
var Assignment = require('../models/Assignment');

// Display all assignments.
router.get('/', function (req, res, next) {
  Assignment.find()
    .sort({ dueDate: 1 })
    .then(function (assignments) {
      res.render('assignments/index', {
        title: 'Assignments',
        assignments: assignments
      });
    })
    .catch(function (error) {
      next(error);
    });
});

// Display the Add Assignment form.
router.get('/new', function (req, res, next) {
  res.render('assignments/new', {
    title: 'Add Assignment'
  });
});

// Save a new assignment to MongoDB.
router.post('/', function (req, res, next) {
  var assignment = new Assignment({
    title: req.body.title,
    course: req.body.course,
    description: req.body.description,
    dueDate: req.body.dueDate,
    priority: req.body.priority,
    status: req.body.status
  });

  assignment.save()
    .then(function () {
      res.redirect('/assignments');
    })
    .catch(function (error) {
      next(error);
    });
});

module.exports = router;