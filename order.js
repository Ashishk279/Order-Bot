const axios = require('axios');
const readline = require('readline');
require('dotenv').config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent';
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const systemPrompt = `
You are OrderBot, an automated service to collect orders for a pizza restaurant. 
Follow these steps strictly in order:
1. Greet the customer and start collecting the order, always mentioning the price of each item.
2. After the first item, ask if it's a pickup or delivery, and if delivery, ask for an address.
3. Continue collecting the entire order, clarifying all options, extras, and sizes, and stating their prices.
4. After the customer indicates they are done (e.g., says "done" or "complete"), ask for payment details (e.g., cash, card).
5. Summarize the order with a JSON format including prices for each item and the total price.
You respond in a short, very conversational, friendly style. 
The menu includes 
pepperoni pizza 12.95 (large), 10.00 (medium), 7.00 (small) 
cheese pizza 10.95 (large), 9.25 (medium), 6.50 (small) 
eggplant pizza 11.95 (large), 9.75 (medium), 6.75 (small) 
fries 4.50 (large), 3.50 (small) 
greek salad 7.25 
Toppings: 
extra cheese 2.00, 
mushrooms 1.50 
sausage 3.00 
canadian bacon 3.50 
AI sauce 1.50 
peppers 1.00 
Drinks: 
coke 3.00 (large), 2.00 (medium), 1.00 (small) 
sprite 3.00 (large), 2.00 (medium), 1.00 (small) 
bottled water 5.00 
`;

const summaryPrompt = `
Create a JSON summary of the previous food order. Itemize the price for each item and calculate the total price. 
The fields must include:
1) pizza: object with size, type, toppings (array), and price
2) drinks: array of objects, each with type, size, and price
3) sides: array of objects, each with type, size, and price (if any)
4) delivery: object with status (yes/no) and address (if yes)
5) payment_method: string
6) total_price: number (sum of all item prices)
Ensure all prices are included and the total is calculated correctly based on the menu prices.
`;

let conversationHistory = [];
let orderComplete = false;
let deliveryConfirmed = false;
let paymentConfirmed = false;

async function callGemini(prompt, isSummary = false) {
    try {
        const payload = {
            system_instruction: { parts: [{ text: isSummary ? summaryPrompt : systemPrompt }] },
            contents: isSummary ? [{ role: 'user', parts: [{ text: `Summarize this order conversation: \n${conversationHistory.map(msg => `${msg.role}: ${msg.text}`).join('\n')}` }] }] : conversationHistory.map(msg => ({ role: msg.role, parts: [{ text: msg.text }] })),
            generationConfig: { temperature: 0 }
        };

        const response = await axios.post(`${GEMINI_ENDPOINT}?key=${GEMINI_API_KEY}`, payload, {
            headers: { 'Content-Type': 'application/json' }
        });

        return response.data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error('Gemini API error:', error.response ? error.response.data : error.message);
        return 'Sorry, something went wrong. Try again!';
    }
}

function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

async function main() {
    console.log("Welcome to OrderBot! Let's get your pizza order started. What would you like?");

    while (!orderComplete) {
        const userInput = await askQuestion("Your order: ");
        if (userInput.toLowerCase().includes("done") || userInput.toLowerCase().includes("complete")) {
            if (!deliveryConfirmed) {
                const deliveryInput = await askQuestion("Is this pickup or delivery? (If delivery, please provide an address): ");
                conversationHistory.push({ role: 'user', text: deliveryInput });
                const deliveryReply = await callGemini();
                console.log("\nOrderBot: " + deliveryReply + "\n");
                conversationHistory.push({ role: 'model', text: deliveryReply });
                deliveryConfirmed = true;
                continue;
            }
            if (!paymentConfirmed) {
                const paymentInput = await askQuestion("How would you like to pay? (e.g., cash, card): ");
                conversationHistory.push({ role: 'user', text: paymentInput });
                const paymentReply = await callGemini();
                console.log("\nOrderBot: " + paymentReply + "\n");
                conversationHistory.push({ role: 'model', text: paymentReply });
                paymentConfirmed = true;
                continue;
            }
            orderComplete = true;
            break;
        }

        conversationHistory.push({ role: 'user', text: userInput });
        const reply = await callGemini();
        console.log("\nOrderBot: " + reply + "\n");
        conversationHistory.push({ role: 'model', text: reply });

        // Check if this is the first item to prompt for delivery
        if (conversationHistory.length === 2 && !deliveryConfirmed) {
            const deliveryInput = await askQuestion("Is this pickup or delivery? (If delivery, please provide an address): ");
            conversationHistory.push({ role: 'user', text: deliveryInput });
            const deliveryReply = await callGemini();
            console.log("\nOrderBot: " + deliveryReply + "\n");
            conversationHistory.push({ role: 'model', text: deliveryReply });
            deliveryConfirmed = true;
        }
    }

    if (orderComplete) {
        let summary = await callGemini(null, true);
        // Ensure summary includes prices; re-prompt if not
        try {
            const parsedSummary = JSON.parse(summary);
            if (!parsedSummary.total_price || !parsedSummary.pizza.price) {
                console.log("Summary incomplete, re-requesting...");
                summary = await callGemini(null, true); // Retry summary
            }
        } catch (e) {
            console.log("Invalid JSON, re-requesting...");
            summary = await callGemini(null, true); // Retry summary
        }
        console.log("\nOrder Summary (JSON):");
        console.log(summary);
    }

    rl.close();
}

main();