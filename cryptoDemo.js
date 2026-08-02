import crypto from 'crypto'

//create a hash

const hash=crypto.createHash('sha256');
hash.update('password124');
console.log(hash.digest('hex'));


//random bytes
crypto.randomBytes(16,(err,buff)=>{

   if(err) throw err;
   
   console.log(buff.toString('hex'));

})

  
//create cypheriv & create decipheriv

const algorith= 'aes-256-cbc'
const key=crypto.randomBytes(32);
const iv=crypto.randomBytes(16);

const cipher=crypto.createCipheriv(algorith,key,iv);
let encrypted=cipher.update('Hello, this is cryptic message from nayem','utf-8','hex');
encrypted+=cipher.final('hex');
console.log(encrypted);

const decipher=crypto.createDecipheriv(algorith,key,iv);
let decrypted=decipher.update(encrypted,'hex','utf-8');
decrypted+=decipher.final('utf-8');
console.log(decrypted);


