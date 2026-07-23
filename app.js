require('dotenv').config();

const express = require("express");
const app = express();

app.use(express.json());

const notes = [
    {
        "id" : 1 ,
        "text" : "My First Notes" ,
        "pinned" : false,
    }
]



// Get Http request

app.get('/notes' , (req, res) => {

    // console.log(req.params);

    res.json(notes);
})

app.get('/notes/:id' , (req, res) => {


    const id = Number(req.params.id) ;

    const note = notes.find(note => note.id === id);
    console.log(note);

    if(!note){
       return res.status(404).json('Not Found');
    }

    res.json(note);

});



// Post request

app.post('/notes', (req, res) => {

    // console.log(req.body);

    // if (!req.body.title) {
    //     return res.status(400).json({
    //         error: "Title is required"
    //     });
    // }

    const newNote = {
        "id" : notes.length + 1,
        "text" : req.body.text  || "new text",
        "pinned" : req.body.pinned ||  false,
    }

    notes.push(newNote);
    res.status(201).json(newNote);

});



// patch


app.patch('/notes/:id' , (req, res) => {
    const id = Number(req.params.id);

    const note = notes.find(note => note.id === id);
    if(!note){
        return res.status(404).json('Not Found');
    }

    if(req.body.text !== undefined ){
        note.text = req.body.text;
    }
    if(req.body.pinned !== undefined){
        note.pinned = req.body.pinned;
    }

    res.status(200).json(note);

});


// delete

app.delete('/notes/:id' , (req, res) => {
    const id = Number(req.params.id);

    const note = notes.find(note => note.id === id);

    if(!note){
        return res.status(404).json('Not Found'); // serrver ke pass phuncha but not understanble  what u ask
    }

    const idx = notes.indexOf(note);
    notes.splice(idx, 1);

    res.status(200).json({
        "message" :  `notes deleted`
    });

})



app.listen((process.env.PORT || 3000), (err) => {
    console.log('Listening on port ' + (process.env.PORT || 3000));
});