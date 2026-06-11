import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: "AQ.Ab8RN6LzkCNdm-1H5pe5g5rM6H_Ih0pWofKiUX1zHOfjrJTnTA" });
ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: "hello",
}).then(r => console.log(r.text)).catch(e => console.error(e.message));
