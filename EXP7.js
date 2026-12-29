const express = require('express'); 
const mongoose = require('mongoose'); 
const app = express(); 
app.use(express.json()); 
const PORT = 5000; 
const DB_NAME = 'vishalDB'; 
const COLLECTION_NAME = 'vishalDB'; 
const studentSchema = new mongoose.Schema({ 
student_id: Number, 
    name: String, 
    age: Number, 
    gender: String, 
    branch: String, 
    year: Number, 
    semester: Number, 
    cgpa: Number, 
    attendance: Number, 
    city: String 
}, { 
    strict: false, 
    collection: COLLECTION_NAME 
}); 
 
const Student = mongoose.model('Student', studentSchema); 
app.get('/', (req, res) => { 
    res.send(` 
    <!DOCTYPE html> 
    <html> 
    <head> 
        <title>Student Management System</title> 
 
        <style> 
            body { 
                font-family: Arial; 
                background: #f1f5f9; 
                padding: 20px; 
            } 
 
            h1 { 
                text-align: center; 
                color: #1e293b; 
            } 
 
            .container { 
                background: white; 
                padding: 20px; 
                border-radius: 10px; 
                overflow-x: auto; 
            } 
            table { 
                width: 100%; 
                border-collapse: collapse; 
            } 
            th, td { 
                padding: 12px; 
                border: 1px solid #ddd; 
                text-align: center; 
            } 
            th { 
                background: #2563eb; 
                color: white; 
            } 
 
            tr:nth-child(even) { 
                background: #eff6ff; 
            } 
        </style> 
    </head> 
    <body> 
 
        <h1>Student Management System</h1> 
 
        <div class="container"> 
 
            <h3 id="count">Loading...</h3> 
 
            <table> 
                <thead> 
                    <tr> 
                        <th>Student ID</th> 
                        <th>Name</th> 
                        <th>Age</th> 
                        <th>Gender</th> 
                        <th>Branch</th> 
                        <th>Year</th> 
                        <th>Semester</th> 
                        <th>CGPA</th> 
                        <th>Attendance</th> 
                        <th>City</th> 
                    </tr> 
                </thead> 
 
                <tbody id="studentTable"></tbody> 
            </table> 
 
            <p id="message"></p> 
 
        </div> 
 
        <script> 
            async function loadStudents() { 
 
                try { 
                    const response = await fetch('/students'); 
 
                    if (!response.ok) { 
                        throw new Error('Failed to load students'); 
                    } 
 
                    const students = await response.json(); 
 
                    const table = document.getElementById('studentTable'); 
 
                    table.innerHTML = ''; 
 
                    document.getElementById('count').textContent = 
                        'Total Students: ' + students.length; 
 
                    students.forEach(student => { 
 
                        const row = document.createElement('tr'); 
 
                        const values = [ 
                            student.student_id, 
                            student.name, 
                            student.age, 
                            student.gender, 
                            student.branch, 
                            student.year, 
                            student.semester, 
                            student.cgpa, 
                            student.attendance, 
                            student.city 
                        ]; 
 
                        values.forEach(value => { 
 
                            const td = document.createElement('td'); 
 
                            td.textContent = value ?? ''; 
 
                            row.appendChild(td); 
 
                        }); 
 
                        table.appendChild(row); 
 
                    }); 
 
                    if (students.length === 0) { 
                        document.getElementById('message').textContent = 
                            'No student records found.'; 
                    } 
 
                } catch (error) { 
 
                    document.getElementById('message').textContent = 
                        error.message; 
 
                    console.log(error); 
 
                } 
            } 
 
            loadStudents(); 
        </script> 
 
    </body> 
    </html> 
    `); 
}); 
app.get('/students', async (req, res) => { 
    try { 
        const students = await Student.find({}).lean(); 
 
        console.log("Database:", mongoose.connection.name); 
        console.log("Collection:", Student.collection.name); 
        console.log("Fetched Students:", students.length); 
 
        res.status(200).json(students); 
 
    } catch (error) { 
        console.log("Error:", error.message); 
 
        res.status(500).json({ 
            message: error.message 
        }); 
    } 
});  
app.get('/students/:id', async (req, res) => { 
 
    try { 
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) { 
            return res.status(400).json({ 
                message: 'Invalid ID' 
            }); 
        } 
 
        const student = await Student.findById(req.params.id); 
 
        if (!student) { 
            return res.status(404).json({ 
                message: 'Student not found' 
            }); 
        } 
 
        res.json(student); 
 
    } catch (error) { 
        res.status(500).json({ 
            message: error.message 
        }); 
    } 
}); 
 
app.post('/students', async (req, res) => { 
 
    try { 
        const student = await Student.create(req.body); 
 
        res.status(201).json(student); 
 
    } catch (error) { 
        res.status(400).json({ 
            message: error.message 
        }); 
    } 
}); 
app.put('/students/:id', async (req, res) => { 
 
    try { 
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) { 
            return res.status(400).json({ 
                message: 'Invalid ID' 
            }); 
        } 
 
        const student = await Student.findByIdAndUpdate( 
            req.params.id, 
            req.body, 
            { new: true, runValidators: true } 
        ); 
 
        if (!student) { 
            return res.status(404).json({ 
                message: 'Student not found' 
            }); 
        } 
 
        res.json(student); 
 
    } catch (error) { 
        res.status(400).json({ 
            message: error.message 
        }); 
    } 
}); 
app.delete('/students/:id', async (req, res) => { 
 
    try { 
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) { 
            return res.status(400).json({ 
                message: 'Invalid ID' 
            }); 
        } 
 
        const student = await Student.findByIdAndDelete(req.params.id); 
 
        if (!student) { 
            return res.status(404).json({ 
                message: 'Student not found' 
            }); 
        } 
 
        res.json({ 
            message: 'Student deleted successfully' 
        }); 
 
    } catch (error) { 
        res.status(500).json({ 
            message: error.message 
        }); 
    } 
}); 
async function startServer() { 
 
    try { 
        await mongoose.connect( 
            'mongodb://127.0.0.1:27017/vishalDB' 
        ); 
 
        console.log('MongoDB connected'); 
 
        console.log('Database:', DB_NAME); 
        console.log('Collection:', COLLECTION_NAME); 
 
        const total = await mongoose.connection.db 
            .collection(COLLECTION_NAME) 
            .countDocuments(); 
 
        console.log('Total Students:', total); 
 
        app.listen(PORT, () => { 
            console.log( 
                'Server running on http://localhost:' + PORT 
            ); 
        }); 
 
    } catch (error) { 
        console.log('MongoDB Error:', error.message); 
    } 
} 
startServer();