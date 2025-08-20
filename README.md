# OrderBot - Pizza Restaurant Chatbot

Welcome to **OrderBot**, a conversational chatbot built using **Node.js** and the **Gemini API** to handle pizza restaurant orders interactively via the terminal. This bot guides users through ordering, handles delivery and payment details, and provides a **JSON summary of the order**.

## Overview

OrderBot is designed to:

- Greet customers and collect their pizza orders.
- Ask about delivery (pickup or delivery with address) and payment method.
- Clarify options, extras, and sizes with corresponding prices.
- Summarize the order in JSON format, including itemized prices and a total.

The bot uses a \`while\` loop to manage the conversation flow and exits when the order is complete, providing a detailed summary.

## Features

- Interactive terminal-based interface using \`readline\`.
- Integration with the **Gemini API** for natural language processing.
- Strict adherence to a step-by-step order process:
  - Greet
  - Collect order
  - Ask delivery
  - Ask payment
  - Summarize
- Menu with prices for pizzas, toppings, drinks, and sides.
- JSON output with itemized prices and total cost.

## Prerequisites

- **Node.js**: Version 14.x or higher
- **npm**: Comes with Node.js
- **Gemini API Key**: Obtain a free key from [Google AI Studio](https://aistudio.google.com/)

## Installation

### 1. Clone the Repository or Create a New Project Directory

\`\`\`bash
mkdir OrderBot
cd OrderBot
\`\`\`

### 2. Initialize a Node.js Project

\`\`\`bash
npm init -y
\`\`\`

### 3. Install Dependencies

\`\`\`bash
npm install axios dotenv
\`\`\`

### 4. Set Up Environment Variables

Create a \`.env\` file in the project root:

\`\`\`env
GEMINI_API_KEY=your_api_key_here
\`\`\`

> 🔐 **Security Note**: Never commit your \`.env\` file to version control. Ensure it's in \`.gitignore\`.

### 5. Save the Code

Copy the chatbot logic into a file named \`orderbot.js\` in the project directory.

## Usage

### Run the Application

\`\`\`bash
node orderbot.js
\`\`\`

### Interact with OrderBot

Follow the prompts to enter your order (e.g., *"I want a large pepperoni pizza"*).  
Respond to questions about toppings, drinks, delivery, and payment.  
Type \`done\` when finished to get the order summary.

---

### Example Interaction

\`\`\`
Welcome to OrderBot! Let's get your pizza order started. What would you like?
Your order: i want to order large pepperoni pizza
OrderBot: Hi there! Great choice! A large pepperoni pizza is $12.95. Anything else for you?
Is this pickup or delivery? (If delivery, please provide an address): pickup
OrderBot: Okay, pickup. Anything else for you?
Your order: Yes, add extra cheese and a coke
OrderBot: Awesome! Extra cheese adds $2.00 to your pizza, and a coke... what size? We have large ($3.00), medium ($2.00), and small ($1.00).
Your order: The coke size in medium
OrderBot: Perfect! A medium coke is $2.00. Anything else I can get for you?
Your order: done
How would you like to pay? (e.g., cash, card): cash
OrderBot: Great, payment by cash. Let me summarize your order...

Order Summary (JSON):
{
  "pizza": {
    "size": "large",
    "type": "pepperoni",
    "toppings": ["extra cheese"],
    "price": 14.95
  },
  "drinks": [
    {
      "type": "coke",
      "size": "medium",
      "price": 2.00
    }
  ],
  "sides": [],
  "delivery": {
    "status": "no"
  },
  "payment_method": "cash",
  "total_price": 16.95
}
\`\`\`

## Menu

### Pizzas

| Type       | Large     | Medium    | Small   |
|------------|-----------|-----------|---------|
| Pepperoni  | \$12.95   | \$10.00   | \$7.00  |
| Cheese     | \$10.95   | \$9.25    | \$6.50  |
| Eggplant   | \$11.95   | \$9.75    | \$6.75  |

### Sides

- Fries: \$4.50 (large), \$3.50 (small)
- Greek Salad: \$7.25

### Toppings

- Extra Cheese: \$2.00
- Mushrooms: \$1.50
- Sausage: \$3.00
- Canadian Bacon: \$3.50
- AI Sauce: \$1.50
- Peppers: \$1.00

### Drinks

| Drink         | Large     | Medium    | Small   |
|---------------|-----------|-----------|---------|
| Coke          | \$3.00    | \$2.00    | \$1.00  |
| Sprite        | \$3.00    | \$2.00    | \$1.00  |
| Bottled Water | \$5.00    | —         | —       |

## Troubleshooting

- **API Errors**: Ensure your Gemini API key is valid and has sufficient quota. Check the \`.env\` file and console logs for error details.
- **Missing Prices**: If the summary lacks prices, the bot will retry the summary request. Verify the conversation history includes price mentions.
- **Exit Issues**: Type \`done\` clearly to exit the loop after providing delivery and payment details.

## Contributing

Feel free to fork this repository and submit pull requests for improvements, such as:
- Adding more menu items
- Enhancing the UI with a web interface
- Supporting multiple languages

## License

This project is open-source under the **MIT License**. See the \`LICENSE\` file for details (if added).

## Acknowledgements

- Built using **Node.js** and the **Gemini API** by Google.
- Inspired by the **DeepLearning.AI ChatGPT Prompt Engineering** course.
EOF