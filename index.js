import express from "express";
import bodyParser from "body-parser";
import path, {dirname} from 'path';
import { fileURLToPath } from "url";
import fs from "fs";

const __dirname=dirname(fileURLToPath(import.meta.url));

const app=express();
const port=3000;

app.use(bodyParser.urlencoded({extended:true}));

app.set("view engine", "ejs");
app.use(express.static("public"));


const folder=path.join(__dirname,"public","texts");

//home page blog showing



//read files in the text folder
fs.readdir(folder,(err,files)=>{
    if(err){
        console.log(err);
        return res.status(500).send("Unable to read folder");
    }
    app.locals.files=files;
});


//read blogs for edit
function blogEdit(filename,callback){

    const blogPath=path.join(__dirname,"public","texts",filename);
    fs.readFile(blogPath,'utf8',(err,data)=>{
        if(err){
            console.error(err);
            callback(err,null);
            return;
        }
        callback(null,data);
    });

}

//delete blog

function deleteBlog(filename){
    const blogPath=path.join(__dirname,"public","texts",filename);

    fs.unlink(blogPath,(err)=>{
        if(err){
            console.log("error...");
            return;
        }

        console.log('file deleted successfully')

    });
}



app.get("/",(req,res)=>{
    res.render("index.ejs",{textLen:0,page:"home"});

});

app.get("/myblogs",(req,res)=>{

    res.render("myblogs.ejs",{page:"myblog"})

});

app.get("/about",(req,res)=>{
    res.render("about.ejs",{page:"about"});

});

app.get("/contact",(req,res)=>{
    res.render("contact.ejs",{page:"contact"});

});

// -------------------------------------

app.post("/post",(req,res)=>{
    const blog=req.body.blog;
    const textLength=blog.length;
    // console.log(textLength);

    //write file

    const content=blog;
    const filePath=path.join(__dirname,"public","texts","blogText.txt");

    fs.writeFile(filePath,content,err=>{
        if(err){
            console.error(err);
        } else{
            console.log("file written successufully");
        }
    });


    res.render("index.ejs",{blogText:blog, textLen:textLength,page:"home"});
     
});


app.get("/edit/:filename",(req,res)=>{

    const filename=req.params.filename;
    // console.log(filename);
    

    blogEdit(filename,(err,content)=>{
        if(err){
            console.error(err);
        }else{
            // console.log(content);
            res.render("myblogs.ejs",{page:"myblog",text:content,filename:filename});
        }
    });

});

app.get("/delete",(req,res)=>{

    const filename="blogText.txt"

    deleteBlog(filename);
    res.render("myblogs.ejs",{page:"myblog"});


});


app.listen(port,()=>{
    console.log(`AlBlog Serer is running on port ${port}`);
});


