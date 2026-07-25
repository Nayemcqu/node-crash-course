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

fs.readFile('./text.txt','utf-8').then((data)=>console.log(data)).catch((err)=>console.log(err))