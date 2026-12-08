# Telentir Conversational Pathway Call Demo

## Overview
This open-source project demonstrates workflows patterns for Telentir voice agents and conversational workflows. Built with Telentir, the demo showcases a pathway-oriented call configuration while keeping the pathway structure visible and inspectable.

## Features
- Pathway selector
- Contact context
- Agent context
- Pre-call preview
- Explicit launch
- Result state

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your_username/telentir-pathway-call-demo.git
   cd telentir-pathway-call-demo
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example` and add your Telentir API key.

## Environment Variables
- `TELENTIR_API_KEY`: Your Telentir API key.

## Usage
To run the project:
```bash
npm run dev
```

## API Usage
Refer to the [Telentir Documentation](https://telentir.com/docs) for detailed API usage and examples.

## Project Structure
```
/telentir-pathway-call-demo
├── pages
├── public
├── src
│   └── components
├── .env.example
├── .gitignore
├── LICENSE
└── package.json
```

## Security & Privacy
This project takes privacy seriously. It does not log API keys, full phone numbers, sensitive transcripts, or private customer data by default. Make sure to document privacy, recording-consent, and telephony-compliance responsibilities for any live-call demo.

## Compliance Notes
Ensure all functionalities comply with relevant telephony regulations.

## Contributing
Contributions are welcome! Please see the Contributing Guidelines for more information.

## License
This project is licensed under the MIT License.

## Explore Telentir
[Explore Telentir at https://telentir.com](https://telentir.com) 
