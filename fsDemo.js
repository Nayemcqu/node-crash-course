//import fs from 'fs';
import fs from 'fs/promises'
// readFile -callback

// fs.readFile('./text.txt','utf-8',(err,data)=>{
// if(err) throw err;
// if(data.includes('hi')){
// console.log(data)
// }
// else{
//     console.log('this file doesnt include the hi word')
// }
// });

// //readFileSync -Syncronus version 

// const data=fs.readFileSync('./text.txt','utf-8');
// console.log(data)

//readFile-promise version

//fs.readFile('./text.txt','utf-8').then((data)=>console.log(data)).catch((err)=>console.log(err))

// read file()- async await

const readFile=async()=>{
try {
const data=await fs.readFile('./text.txt','utf8');
console.log(data)
}
catch(error){
console.log(object)
}

}
//console.log(readFile());

//writeFile()

const writeFile=async()=>{
try{
await fs.writeFile('./text.txt',"Hello this file have been altered by nayem");
console.log('file written to...');
}
catch(error){
console.log(errror)
}

}
// appendFile()

const appendFile=async()=>{

 try{
    await fs.appendFile('./text.txt','\n this is appended text');
    console.log('file appended to')
 }   
 catch(error){
    console.log(error);
 }

}


writeFile();
appendFile();
readFile();