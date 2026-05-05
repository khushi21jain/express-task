const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Helper function for standardized response format (Step 5 Requirement)
const standardResponse = (message, data = null) => ({
    message: message,
    data: data,
    time: new Date().toISOString()
});

// --- STEP 3: Middleware (Adjusted for exact document wording) ---
app.use((req, res, next) => {
    const currentTime = new Date().toLocaleString();
    // Adjusted log message to match "Request received at: CURRENT_TIME"
    console.log(`Request received at: ${currentTime}`); 
    console.log(`Method: ${req.method}, URL: ${req.url}`);
    next();
});

let users = [
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" }
];

// --- ROUTES ---

// GET / -> Updated to use JSON format from Step 5
app.get('/', (req, res) => {
    res.json(standardResponse("Server Running"));
});

app.get('/users', (req, res) => {
    res.json(standardResponse("Users retrieved successfully", users));
});

app.post('/users', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json(standardResponse("Name and email are required"));
    }
    if (users.find(u => u.email === email)) {
        return res.status(400).json(standardResponse("Email already exists"));
    }
    const newUser = { id: users.length > 0 ? users[users.length - 1].id + 1 : 1, name, email };
    users.push(newUser);
    res.status(201).json(standardResponse("User created successfully", newUser));
});

app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const initialLength = users.length;
    users = users.filter(user => user.id !== userId);
    if (users.length === initialLength) {
        return res.status(404).json(standardResponse("User not found"));
    }
    res.json(standardResponse(`User with ID ${userId} deleted`));
});

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (email === "admin@gmail.com" && password === "1234") {
        res.status(200).json(standardResponse("Login Success"));
    } else {
        res.status(401).json(standardResponse("Invalid Credentials"));
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:3000`);
});