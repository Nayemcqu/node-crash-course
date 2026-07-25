import http from 'http';
const PORT=process.env.PORT;
import fs from 'fs/promises';
import url from 'url';
import path from 'path';

//get current path
const __filename=url.fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);

console.log(__filename,__dirname);


const server=http.createServer(async (req,res)=>{

try{
    if(req.method==='GET'){

let filePath;

        if(req.url==='/'){

            filePath=path.join(__dirname,'public','index.html');
}
else if(req.url==='/about'){
    filePath=path.join(__dirname,'public','about.html');
}
else{
   throw new Error('File not found'); 
}

const data=await fs.readFile(filePath);
res.setHeader('Content-Type','text/html');
res.end(data);
    }
    else{
        throw new Error('Method not allowed');
    }

}
catch(err){
    res.setHeader('Content-Type','text/html');
    res.statusCode=500;
    res.end('<h1>Internal Server Error</h1>');
}




});

server.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})