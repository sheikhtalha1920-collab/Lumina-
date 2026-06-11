import * as genai from '@google/genai';
import { GoogleGenAI } from '@google/genai';

console.log('Exports:', Object.keys(genai));
console.log('GoogleGenAI type:', typeof GoogleGenAI);
if (typeof GoogleGenAI === 'function') {
    console.log('GoogleGenAI prototype:', Object.keys(GoogleGenAI.prototype));
}
