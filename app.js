
const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: String,
    branch: String
});

const Student = mongoose.model('Student', studentSchema);

// Home Page
app.get('/', (req, res) => {

    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Student Registration</title>

        <style>
            body {
                font-family: Arial;
                background: #eaf0f8;
                text-align: center;
                margin-top: 100px;
            }

            .container {
                width: 350px;
                margin: auto;
                padding: 30px;
                background: white;
                border-radius: 12px;
                box-shadow: 0 4px 15px #ccc;
            }

            input {
                width: 90%;
                padding: 12px;
                margin: 10px 0;
                box-sizing: border-box;
                border: 1px solid #ccc;
                border-radius: 5px;
            }

            button {
                width: 95%;
                padding: 12px;
                background: #2563eb;
                color: white;
                border: none;
                border-radius: 5px;
                cursor: pointer;
            }

            button:hover {
                background: #1d4ed8;
            }

            #studentForm[hidden] {
                display: none;
            }

            #message {
                color: green;
                font-weight: bold;
            }
        </style>
    </head>

    <body>

        <div class="container">

            <h1>Student Portal</h1>

            <button id="openForm" onclick="showForm()">
                Click Here to Register
            </button>

            <form id="studentForm" action="/add-student"
                  method="POST" hidden>

                <h2>Registration Form</h2>

                <input type="text" name="name"
                    placeholder="Enter Name" required>

                <input type="number" name="age"
                    placeholder="Enter Age" required>

                <input type="email" name="email"
                    placeholder="Enter Email" required>

                <input type="text" name="branch"
                    placeholder="Enter Branch" required>

                <button type="submit">Submit</button>

            </form>

            <p id="message"></p>

        </div>

        <script>
            function showForm() {
                document.getElementById("studentForm").hidden = false;
                document.getElementById("openForm").hidden = true;
            }
        </script>

    </body>
    </html>
    `);

});

// Save Data in MongoDB
app.post('/add-student', async (req, res) => {

    try {

        const student = new Student({
            name: req.body.name,
            age: req.body.age,
            email: req.body.email,
            branch: req.body.branch
        });

        await student.save();

        res.send(`
            <h2>Student Data Saved Successfully!</h2>
            <a href="/">Go Back</a>
        `);

    } catch (error) {

        console.log(error);
        res.status(500).send("Error saving student data");

    }

});

// Start Server
app.listen(5000, '127.0.0.1', () => {
    console.log("Server running at http://127.0.0.1:5000");
});
