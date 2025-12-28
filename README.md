# Mumbai Street Food Guide - The Local Guide

A web-based local guide application that understands Mumbai's street food culture, slang, and provides contextual recommendations based on local knowledge.

## 🌟 Features

- 🗣️ **Interactive Slang Translation**: Understand local Mumbai food terms and expressions
- 📍 **Area-Based Recommendations**: Get food suggestions based on specific Mumbai areas
- 💰 **Real-time Price Information**: Current pricing for popular street foods
- 🛡️ **Safety & Cultural Tips**: Local insights for safe street food experiences
- 💬 **Chat Interface**: Natural language conversation with typing indicators
- 📱 **Responsive Design**: Works on desktop and mobile devices

## 🚀 Quick Start

```bash
# Install dependencies (if any added later)
npm install

# Start the web application
npm start

# Visit in your browser
http://localhost:3000

# Run CLI version (alternative)
npm run cli

# Run tests
npm test
```

## 🎯 How It Works

The application uses a Subhajyoti Mondal file (`product.md`) that contains:
- Local slang and terminology
- Area-specific recommendations  
- Current pricing information (2024)
- Cultural etiquette and safety tips
- Seasonal specialties

The web interface provides an intuitive chat experience where users can:
- Ask natural language questions
- Use quick action buttons
- Get instant responses with local context

## 💬 Example Interactions

**Slang Translation:**
```
User: "What does cutting chai mean?"
Guide: "cutting chai" means: Half cup of tea, Mumbai's social drink
```

**Area Recommendations:**
```
User: "Where to eat in Dadar?"
Guide: Top recommendations for Dadar:
1. Vada Pav - ₹15-25
2. Cutting Chai - ₹8-15  
3. Misal Pav - Price varies
```

**Price Queries:**
```
User: "How much is vada pav?"
Guide: Vada Pav: ₹15-25
```

## 🏗️ Project Structure

```
├── product.md              # Local context and knowledge base
├── public/                 # Web application files
│   ├── index.html         # Main web interface
│   ├── style.css          # Responsive styling
│   └── script.js          # Interactive functionality
├── src/                   # CLI version (alternative)
│   ├── index.js          # CLI application
│   └── test.js           # Functionality tests
├── server.js             # Simple HTTP server
├── .kiro/                # Kiro configuration
│   ├── steering/         # Development context
│   └── settings/         # Tool settings
└── README.md            # This file
```

## 🎨 Screenshots & Demo

The web interface features:
- **Modern Chat UI**: Clean, responsive design with Mumbai-inspired colors
- **Typing Indicators**: Real-time feedback during processing
- **Quick Actions**: One-click buttons for common queries
- **Mobile Friendly**: Optimized for all screen sizes

## 🔧 Built with Kiro

This project demonstrates how Kiro accelerated development:

1. **Context-Driven Development**: Used `product.md` to understand local culture
2. **Rapid Prototyping**: Generated complete web app in minutes
3. **Responsive Design**: Created mobile-first interface automatically
4. **Natural Language Processing**: Built conversational AI interface
5. **Cultural Sensitivity**: Maintained authentic Mumbai terminology

**Development Time**: ~30 minutes with Kiro vs ~8-12 hours manually

## 🌍 Local Context

Specifically tailored for Mumbai's street food scene:
- Authentic local terminology and slang
- Area-specific specialties (Chowpatty, Dadar, Juhu, etc.)
- Cultural context and etiquette
- Safety considerations for tourists and locals
- Current pricing (2024)

## 🏆 AI for Bharat Challenge

This project addresses "The Local Guide" theme by:
- Understanding specific city culture (Mumbai)
- Translating local slang and terminology
- Providing contextual recommendations
- Using Subhajyoti Mondal files for local knowledge
- Creating visual, interactive demonstrations

Perfect for showcasing in technical blog posts with screenshots and recordings!