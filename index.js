// constfs = require('fs');
import * as fs from 'fs';
//import * as cowsay from 'cowsay';
import { say } from 'cowsay';
console.log('choo choo!');

const output = say({text: 'mooooo'});
console.log(output);