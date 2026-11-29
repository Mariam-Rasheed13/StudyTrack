- Course: INFR3120
- Assignment: Assignment 3
- Due date: November 29, 2026
- Student: Mariam Rasheed

StudyTrack

Project Overview:
StudyTrack is a web application for keeping track of university assignments.
It allows students to add assignments, view their upcoming work, update details, and delete assignments when they are no longer needed.

Students can use StudyTrack to keep track of their assignments, deadlines, and progress.

Main Features:

- Homepage introducing StudyTrack.
- Assignments page displaying records saved in MongoDB.
- Form for creating a new assignment.
- Option to edit an existing assignment.
- Option to delete an assignment after confirmation.
- Shared header and footer across the website.
- Responsive layout for different screen sizes.
- Assignment information stored using MongoDB Atlas and Mongoose.

Assignment Information:
Each assignment contains the following information:
- Title: the name of the assignment.
- Course: the course the assignment belongs to.
- Description: additional information about the work.
- Due date: the assignment deadline.
- Priority: Low, Medium, or High.
- Status: Not Started, In Progress, or Completed.

The assignments are displayed in due date order.
Each assignment is stored as a separate document in the database.

Technologies Used:
- Node.js: runs the application on the server.
- Express.js: handles routes and server requests.
- EJS: creates the website pages using templates. The EJS templates display information returned by Express.
- MongoDB Atlas: stores assignment records online.
- Mongoose: defines the assignment model and communicates with MongoDB.
- Bootstrap 5.3.9: provides responsive layout and form styling. Bootstrap JavaScript is included for interactive components.
- HTML: provides the structure of the pages.
- CSS: controls colours, spacing, and the website’s appearance.

Application Structure:
The project files are organized into folders for routes, models, views, configuration, and website files.
StudyTrack/
|– bin/
|   |– www
|– config/
|   |– database.js
|– models/
|   |– Assignment.js
|– public/
|   |– javascripts/
|   |   |– bootstrap/
|   |       |– bootstrap.bundle.min.js
|   |– stylesheets/
|   |   |– bootstrap/
|   |   |   |– bootstrap.min.css
|   |   |– style.css
|– routes/
|   |– index.js
|   |– assignments.js
|– views/
|   |– assignments/
|   |   |– index.ejs
|   |   |– new.ejs
|   |   |– edit.ejs
|   |– partials/
|   |   |– header.ejs
|   |   |– footer.ejs
|   |– index.ejs
|   |– error.ejs
|– .env
|– .gitignore
|– app.js
|– package.json
|– package-lock.json
|– Project Plan.docx
|– README.md

- app.js configures the Express application.
- config/database.js connects the application to MongoDB Atlas.
- models/Assignment.js defines the assignment schema.
- routes/index.js contains the homepage route.
- routes/assignments.js contains the assignment routes.
- The views folder contains the EJS pages.
- The public folder contains Bootstrap files and custom CSS.

Website Pages:

Home:
The homepage introduces the purpose of StudyTrack and provides access to the assignment section.

Assignments:
Users can view all saved assignments on this page. The assignments are retrieved from the MongoDB database.

Add Assignment:
The form is used to enter the details of a new assignment. The information is saved to the database when the form is submitted.

Edit Assignment:
The form displays the selected assignment so its details can be changed. The updated information is saved to the database.

Routes:
- GET /: displays the homepage.
- GET /assignments: displays all assignments.
- GET /assignments/new: displays the add assignment form.
- POST /assignments: creates a new assignment.
- GET /assignments/:id/edit: displays the selected assignment for editing.
- POST /assignments/:id/edit: saves changes to an assignment.
- POST /assignments/:id/delete: deletes the selected assignment.

The assignment routes are defined in routes/assignments.js.
Form information is sent to the Express routes for processing.
The routes use the Assignment model to communicate with MongoDB.
Errors are passed to the Express error handler when necessary.

MongoDB and Mongoose:
The Assignment model defines the fields and validation rules for each record.

The schema includes required fields for the assignment title, course, description, and due date. Priority and status use specified values.
The default priority is Medium and the default status is Not Started.

The application retrieves records using the Assignment model.
Changes made through the forms are reflected in the assignments list.
New records are created, existing records are updated, and selected records can be deleted through the application.

Mongoose validation checks assignment information before it is saved.

Running the Application Locally:

Requirements:
- Node.js and npm installed.
- A MongoDB Atlas account and database.
- The StudyTrack project files.

Installation:
- Open the StudyTrack folder in a terminal.
- Install the project dependencies:
npm install
- Create a .env file in the project root folder.
- Add the MongoDB connection string:
MONGODB_URI=your_mongodb_connection_string
- Replace the example value with your actual MongoDB Atlas connection string.
- Start the application:
npm start
- Open the following address in a browser:
http://localhost:3000

Environment Variables:
The application reads the MongoDB connection string from MONGODB_URI.
The connection string is stored in .env when running locally.
On Render, the same variable is added through the service Environment settings.
Database credentials are kept in environment variables instead of being added directly to the code.

Security and Git:
The .env file contains private database connection information.
It is listed in .gitignore and should not be uploaded to GitHub.
The .gitignore file also excludes node_modules and other unnecessary files.

Before submitting, check that .env is not tracked by Git.
Do not include .env or node_modules in the submission ZIP file.
Include .gitignore in the project and ZIP submission.

Design and Styling:
The project uses Bootstrap 5.3.9 and custom CSS for its layout and styling.
The website uses a light blue and white colour scheme.
The shared header provides navigation between the main pages.
The footer appears across the website.

Bootstrap is used for responsive layout and form styling.
Custom CSS controls the colours, spacing, and overall appearance.
Media queries are included to support smaller screen sizes.

Testing:
The website was tested to make sure its main features work correctly.
The following functions were tested:
- Opening the homepage.
- Viewing assignments retrieved from MongoDB.
- Adding a new assignment.
- Editing an existing assignment.
- Deleting an assignment after confirmation.
- Checking that updated information appears in the assignments list.
- Checking that deleted records no longer appear in the list.
- Viewing the website at different screen sizes.
- Checking that required form fields are completed.

The application also handles records that cannot be found.
Invalid or missing assignment records are passed to the error handler.

Deployment:
The application is configured for deployment using Render.
Render installs the dependencies using npm install and starts the application using the npm start command.

The MongoDB connection string is configured as the MONGODB_URI environment variable in the Render service settings.

Render URL: https://studytrack-4ae3.onrender.com

GitHub repository: https://github.com/Mariam-Rasheed13/StudyTrack

Project Plan:
The Project Plan.docx file is included in the repository.
It describes the project idea, objectives, main features, technologies, workflow, and planned website design.

External References:
- Express documentation: https://expressjs.com/
- EJS documentation: https://ejs.co/
- Mongoose documentation: https://mongoosejs.com/docs/
- MongoDB documentation: https://www.mongodb.com/docs/
- Bootstrap documentation: https://getbootstrap.com/docs/5.3/

Conclusion:
StudyTrack provides a way to organize university assignments in one place. It allows users to create, view, update, and delete assignment records.
The project uses Express, EJS, MongoDB, and Mongoose to demonstrate server side web development and database operations.