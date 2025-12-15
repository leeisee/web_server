import express from 'express'
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)

const app = express()

app.use(express.urlencoded({extended: false}));
app.use(express.static(path.join(__dirname, "public")));

// console.log(__dirname);

// app.get('/', (req, res) => {
//     res.send('<h1>to the top!!!!!!!!!!</h1>')
// })

app.post('/api/v1/quiz', (req, res) => {
    const answer = req.body.answer;
    if(answer === "2") {
        // res.send("<h1>正解！！</h1>");
        res.redirect("/correct.html");
    } else {
        // res.send("<h1>不正解</h1>");
        res.redirect("/wrong.html");
    }
    res.send(answer);
})

app.get('/api/v1/users', (req, res) => {
    res.send({
    name: "Mike",
    age: 30
    });
})


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
})
