import {getPosts} from './postController.js';
// const {generateRandomNumber,celciusTFarenheite}=require('./utils');
// console.log(generateRandomNumber());
// console.log(celciusTFarenheite(0));

const posts=getPosts();
console.log(posts);