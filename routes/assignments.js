var express = require('express');
var router = express.Router();

// Import the error handler.
var createError = require('http-errors');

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

// Display the Edit Assignment form.
router.get('/:id/edit', function (req, res, next) {
  Assignment.findById(req.params.id)
    .then(function (assignment) {
      if (!assignment) {
        return next(createError(404));
      }

      res.render('assignments/edit', {
        title: 'Edit Assignment',
        assignment: assignment
      });
    })
    .catch(function (error) {
      next(error);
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

// Update an existing assignment in MongoDB.
router.post('/:id/edit', function (req, res, next) {
  Assignment.findById(req.params.id)
    .then(function (assignment) {
      if (!assignment) {
        return next(createError(404));
      }

      assignment.title = req.body.title;
      assignment.course = req.body.course;
      assignment.description = req.body.description;
      assignment.dueDate = req.body.dueDate;
      assignment.priority = req.body.priority;
      assignment.status = req.body.status;

      assignment.save()
        .then(function () {
          res.redirect('/assignments');
        })
        .catch(function (error) {
          next(error);
        });
    })
    .catch(function (error) {
      next(error);
    });
});

// Delete an assignment from MongoDB.
router.post('/:id/delete', function (req, res, next) {
  Assignment.findByIdAndDelete(req.params.id)
    .then(function (assignment) {
      if (!assignment) {
        return next(createError(404));
      }

      res.redirect('/assignments');
    })
    .catch(function (error) {
      next(error);
    });
});

module.exports = router;