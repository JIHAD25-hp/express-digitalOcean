import 'dotenv/config';
import express from 'express'

const app = express()

const port = process.env.PORT || 3000

/*
// This is basic of express
app.get("/", (req, res) => {
    res.send("Hello from Jihad and Backend development");
})

app.get("/ice-tea", (req, res) => {
    res.send("Which ice tea would you prefer?");
})

app.get("/twitter", (req, res) => {
    res.send("jihad_twitter@dotcom");
})
*/

// now let's do some production level implementation with CRUD operations
app.use(express.json())

let teaData = []
let nextId = 1

// add a new tea
app.post('/teas', (req, res) => {
    const {name, price} = req.body
    const newTea = {id: nextId++, name, price}
    teaData.push(newTea)
    res.status(201).send(newTea)
})

// get all tea
app.get('/teas', (req, res) => {
    res.status(201).send(teaData)
})

// get a tea by id
app.get('/teas/:id', (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if (!tea) {
        return res.status(404).send("Tea not found")
    }
    res.status(200).send(tea)
})

// update tea content
app.put('/teas/:id', (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if (!tea) {
        return res.status(404).send("Tea not found")
    }

    const { name, price } = req.body
    tea.name = name
    tea.price = price

    res.status(200).send(tea)
    
})

// delete tea
app.delete('/teas/:id', (req, res) => {
    const index = teaData.findIndex(t => t.id === parseInt(req.params.id))

    if (index < 0) {
        return res.status(404).send('Tea not found')
    }

    let removedTea = teaData.splice(index, 1)

    res.status(200).send(`Deleted`)
    
})

app.listen(port, () => {

    console.log(`Server running on http://localhost:${port}`);
    
})