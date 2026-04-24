const express = require(`express`);
const app = express();  //different http methods: GET(reading), POST(creating), PUT(updating), DELETE(deleting)


//middleware example
//next allows you to go to the next step
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);//this is the functionality of a middleware
    next();
} )

app.use(express.json()); //middleware to parse JSON bodies into normal objects
//middleware is supposed to be positioned before the routes.


//GET http method

app.get(`/`, (req, res) => {        //The first route, usually the home page, is defined using the app.get() method. It listens for GET requests to the root URL ("/") and sends a welcome message as a response.
    res.send(`Welcome to my API`);
})

app.get(`/about`, (req, res) => {
    res.send(`This is the about page`);
})

app.get(`/profile`, (req, res) => {
    res.send(`This is the profile page`);
})

app.get(`/users/:id`, (req, res) => {
    console.log(req.params); //req.params is an object that contains the route parameters. In this case, it will contain the id parameter from the URL.
    const userID = req.params.id;
    res.send(`User ID: ${userID}`);
} )

app.get(`/search`, (req, res) => {
    const query = req.query.keyword;
    res.send(`Search keyword: ${query}`);
})

//JSON responses
app.get(`/api/users`, (req, res) => {
    const users = [
        { id: 1, name: `Alice` },
        { id: 2, name: `Bob` },
        { id: 3, name: `Charlie` }
    ];
    res.json(users);
})


//POST http method
app.post(`/api/users`, (req, res) => {
    const newUser = req.body;
    console.log(`New user has been received:`, newUser);
    res.status(201).json({ 
        message: `User successfully created`, 
        user: newUser 
    });
})


app.post(`/api/todo`, (req, res) => {
    const newTask = req.body;
    console.log(`Your task has been successfully added:`, newTask);
    res.status(201).json({
        message: `Your task has been well added`,
        task: newTask
    })
})

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`server is running at http://localhost:${PORT}`);
})