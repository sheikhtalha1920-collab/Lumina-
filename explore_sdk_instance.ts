import { GoogleGenAI } from '@google/genai';
const ai = new GoogleGenAI({ apiKey: 'test' });
console.log('Instance keys:', Object.keys(ai));
console.log('Instance properties:', Object.getOwnPropertyNames(ai));
console.log('Prototype properties:', Object.getOwnPropertyNames(Object.getPrototypeOf(ai)));
