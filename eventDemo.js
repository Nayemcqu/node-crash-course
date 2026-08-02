import {EventEmitter} from 'events';
const myEmitter=new EventEmitter();

function greetHandler(name){
    console.log(`Hello, ${name}! Welcome to the event demo!`);
}

function goodbyHandler(name){
    console.log(`Goodbye, ${name}! Thanks for joining the event demo!`);
}


// register event listners
myEmitter.on('greet',greetHandler);
myEmitter.on('goodbye',goodbyHandler);

// emite Events
myEmitter.emit('greet','nayem');
myEmitter.emit('goodbye','Amita');

//Error Handling 

myEmitter.on('error',(err)=>{
    console.log('An error occurred:', err);
});

//simulate error

myEmitter.emit('error',new Error('Something went wrong!'));
