const express=require('express');

const app = express();

app.get('/',function(req,res){
     res.send(`
        <h1>Home Page</h1>
        <a href="/about">Go to About Page</a>
    `);
});


app.get('/about', (req, res) => {
    res.send("<h1>About Page</h1>");
});


app.listen(3003,function(){
    console.log("server");
})