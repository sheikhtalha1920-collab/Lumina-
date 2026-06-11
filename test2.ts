import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: "AQ.Ab8RN6LzkCNdm-1H5pe5g5rM6H_Ih0pWofKiUX1zHOfjrJTnTA" });
async function run() {
    try {
        const response = await ai.models.list();
        for await (const model of response) {
            console.log(model.name);
        }
    } catch(e) { console.error(e.message); }
}
run();
