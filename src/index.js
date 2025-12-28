#!/usr/bin/env node

const readline = require('readline');
const fs = require('fs');
const path = require('path');

class MumbaiStreetFoodGuide {
    constructor() {
        this.context = this.loadContext();
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    loadContext() {
        try {
            const contextPath = path.join(__dirname, '..', 'product.md');
            const content = fs.readFileSync(contextPath, 'utf8');
            return this.parseContext(content);
        } catch (error) {
            console.error('Error loading context:', error.message);
            return {};
        }
    }

    parseContext(content) {
        // Use the same comprehensive context as the web app
        return {
            slang: {
                // Everyday Mumbai Slang
                'bindaas': 'Chill / carefree / cool',
                'tapori': 'Street-smart guy (sometimes mischievous)',
                'jhakaas': 'Awesome / super',
                'scene kya hai': 'What\'s going on? / What\'s the plan?',
                'solid': 'Very good / impressive',
                'fattu': 'Coward',
                'bhai': 'Friend / buddy (not actual brother)',
                'setting hai': 'Arrangement is done / problem solved',
                'pakau': 'Boring / irritating',
                'chal na': 'Come on / stop it',
                
                // Local Train & Travel Slang
                'fast hai kya': 'Is this a fast train?',
                'utarne ka hai': 'I need to get down (classic local shout)',
                'chadne ka hai': 'I want to board',
                'adjust kar na': 'Please make space',
                'line maar raha hai': 'Flirting',
                'rush hai': 'Too crowded',
                'window seat mila': 'Lucky moment',
                
                // Street / Tapori Style
                'apun': 'Me / I (tapori style)',
                'tu janta hai mera baap kaun hai': 'Do you know who my father is? (threat/brag)',
                'phod dala': 'Did amazingly well',
                'dekh lenge': 'We\'ll see about that',
                'khatam tata bye-bye': 'All done / finished',
                'bambai ka don': 'Local tough guy (often jokingly)',
                
                // College / Office Slang
                'watt lag gayi': 'Got into trouble / messed up',
                'full on': 'Totally / completely',
                'timepass': 'Doing nothing productive',
                'boss': 'Friend / colleague',
                'kal karega': 'Will do tomorrow (usually never)',
                'scene set hai': 'Everything is under control',
                
                // Fun & Expressive Phrases
                'aye vedya': 'Hey idiot! (can be playful or rude)',
                'kya re bhidu': 'What\'s up, buddy?',
                'zhakaas re': 'Super cool',
                'locha': 'Problem / mess',
                'jhol hai': 'Something\'s fishy',
                'mast': 'Great / enjoyable',
                
                // Food Terms
                'vada pav': 'Mumbai\'s signature burger with potato fritter',
                'pav': 'Bread roll, essential for many Mumbai snacks',
                'bhel': 'Puffed rice snack, Mumbai\'s favorite chaat',
                'cutting chai': 'Half cup of tea, Mumbai\'s social drink',
                'pav bhaji': 'Buttery mashed vegetable curry',
                'misal pav': 'Spicy breakfast or brunch dish',
                'kulfi': 'Traditional ice cream on stick',
                'chutney': 'Various sauces (green mint, sweet tamarind, spicy garlic)'
            },
            prices: {
                'vada pav': '₹15-25',
                'pav bhaji': '₹60-120',
                'bhel puri': '₹30-50',
                'pani puri': '₹30-40',
                'cutting chai': '₹8-15',
                'dosa': '₹40-80',
                'sandwich': '₹40-70',
                'misal pav': '₹40-60'
            },
            areas: {
                'chowpatty': ['Bhel Puri', 'Pani Puri', 'Kulfi'],
                'dadar': ['Vada Pav', 'Misal Pav', 'Cutting Chai'],
                'juhu': ['Pav Bhaji', 'Bhel Puri', 'Beach Snacks'],
                'bandra': ['Frankie', 'Trendy Street Food', 'Modern Twists'],
                'matunga': ['Dosa', 'Idli', 'South Indian Specialties'],
                'andheri': ['Mixed Street Food', 'Late-night Options'],
                'cst': ['Quick Snacks', 'Cutting Chai'],
                'churchgate': ['Quick Snacks', 'Cutting Chai']
            }
        };
    }

    translateSlang(input) {
        const words = input.toLowerCase().split(' ');
        const translations = [];

        for (const word of words) {
            if (this.context.slang[word]) {
                translations.push(`"${word}" means: ${this.context.slang[word]}`);
            }
        }

        return translations;
    }

    getRecommendations(area, preference) {
        const recommendations = {
            'chowpatty': ['Bhel Puri', 'Pani Puri', 'Kulfi'],
            'dadar': ['Vada Pav', 'Cutting Chai', 'Misal Pav'],
            'juhu': ['Pav Bhaji', 'Bhel Puri', 'Sandwich'],
            'bandra': ['Frankie', 'Burger', 'Ice Cream'],
            'matunga': ['Dosa', 'Idli', 'Filter Coffee']
        };

        const areaKey = area.toLowerCase();
        if (recommendations[areaKey]) {
            return recommendations[areaKey];
        }

        // Default recommendations
        return ['Vada Pav', 'Pav Bhaji', 'Bhel Puri'];
    }

    getPriceInfo(food) {
        const foodKey = food.toLowerCase();
        if (this.context.prices[foodKey]) {
            return this.context.prices[foodKey];
        }
        return 'Price not available';
    }

    getSafetyTips() {
        return [
            '🔍 Look for crowded stalls (high turnover = fresh food)',
            '🌧️ Avoid water-based items during monsoon',
            '🍳 Stick to fried items if you have a sensitive stomach',
            '💰 Always carry cash, most vendors don\'t accept cards',
            '⏰ Best time: Evening 5-9 PM when food is freshest'
        ];
    }

    async start() {
        console.log('\n🍛 Welcome to Mumbai Street Food Guide! 🍛');
        console.log('Your local companion for navigating Mumbai\'s amazing street food scene\n');
        
        this.showMenu();
        this.handleUserInput();
    }

    showMenu() {
        console.log('What would you like to do?');
        console.log('1. 🗣️  Translate local slang');
        console.log('2. 📍 Get area recommendations');
        console.log('3. 💰 Check food prices');
        console.log('4. 🛡️  Safety tips');
        console.log('5. 🎯 Quick recommendations');
        console.log('6. ❓ Help');
        console.log('7. 👋 Exit\n');
    }

    async handleUserInput() {
        this.rl.question('Enter your choice (1-7) or type your question: ', async (input) => {
            const choice = input.trim();

            switch (choice) {
                case '1':
                    await this.handleSlangTranslation();
                    break;
                case '2':
                    await this.handleAreaRecommendations();
                    break;
                case '3':
                    await this.handlePriceCheck();
                    break;
                case '4':
                    this.showSafetyTips();
                    break;
                case '5':
                    this.showQuickRecommendations();
                    break;
                case '6':
                    this.showHelp();
                    break;
                case '7':
                    console.log('Thanks for using Mumbai Street Food Guide! Enjoy your food adventure! 🍴');
                    this.rl.close();
                    return;
                default:
                    await this.handleNaturalLanguage(input);
                    break;
            }

            console.log('\n' + '='.repeat(50) + '\n');
            this.showMenu();
            this.handleUserInput();
        });
    }

    async handleSlangTranslation() {
        this.rl.question('Enter Mumbai food slang to translate: ', (input) => {
            const translations = this.translateSlang(input);
            
            if (translations.length > 0) {
                console.log('\n🗣️ Slang Translation:');
                translations.forEach(translation => console.log(`   ${translation}`));
            } else {
                console.log('\n❌ No slang found. Try words like: vada pav, bhel, cutting chai, bhaiya');
            }
        });
    }

    async handleAreaRecommendations() {
        this.rl.question('Which area are you visiting? (Chowpatty/Dadar/Juhu/Bandra/Matunga): ', (area) => {
            const recommendations = this.getRecommendations(area);
            console.log(`\n📍 Top recommendations for ${area}:`);
            recommendations.forEach((food, index) => {
                const price = this.getPriceInfo(food);
                console.log(`   ${index + 1}. ${food} - ${price}`);
            });
        });
    }

    async handlePriceCheck() {
        this.rl.question('Which food item price do you want to check? ', (food) => {
            const price = this.getPriceInfo(food);
            console.log(`\n💰 ${food}: ${price}`);
        });
    }

    showSafetyTips() {
        console.log('\n🛡️ Safety Tips for Street Food:');
        const tips = this.getSafetyTips();
        tips.forEach(tip => console.log(`   ${tip}`));
    }

    showQuickRecommendations() {
        console.log('\n🎯 Quick Recommendations:');
        console.log('   🥇 First-timer: Vada Pav at Dadar');
        console.log('   🌶️  Spicy lover: Misal Pav with extra spice');
        console.log('   🥗 Health conscious: Fresh fruit juice + grilled sandwich');
        console.log('   💰 Budget friendly: Cutting chai + vada pav (under ₹40)');
        console.log('   🌙 Late night: Mohammed Ali Road kebabs');
    }

    showHelp() {
        console.log('\n❓ Help:');
        console.log('   • Type numbers 1-7 for specific actions');
        console.log('   • Or ask natural questions like:');
        console.log('     - "What does bhaiya mean?"');
        console.log('     - "Where to eat in Bandra?"');
        console.log('     - "How much is vada pav?"');
        console.log('     - "Safety tips for street food"');
    }

    async handleNaturalLanguage(input) {
        const lowerInput = input.toLowerCase();
        
        if (lowerInput.includes('mean') || lowerInput.includes('translate')) {
            const translations = this.translateSlang(input);
            if (translations.length > 0) {
                console.log('\n🗣️ Translation:');
                translations.forEach(translation => console.log(`   ${translation}`));
            } else {
                console.log('\n❌ No translations found in your query.');
            }
        } else if (lowerInput.includes('where') || lowerInput.includes('area') || lowerInput.includes('recommend')) {
            const areas = ['chowpatty', 'dadar', 'juhu', 'bandra', 'matunga'];
            const foundArea = areas.find(area => lowerInput.includes(area));
            
            if (foundArea) {
                const recommendations = this.getRecommendations(foundArea);
                console.log(`\n📍 Recommendations for ${foundArea}:`);
                recommendations.forEach((food, index) => {
                    const price = this.getPriceInfo(food);
                    console.log(`   ${index + 1}. ${food} - ${price}`);
                });
            } else {
                this.showQuickRecommendations();
            }
        } else if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('much')) {
            const foods = Object.keys(this.context.prices);
            const foundFood = foods.find(food => lowerInput.includes(food));
            
            if (foundFood) {
                const price = this.getPriceInfo(foundFood);
                console.log(`\n💰 ${foundFood}: ${price}`);
            } else {
                console.log('\n💰 Common prices:');
                Object.entries(this.context.prices).slice(0, 5).forEach(([food, price]) => {
                    console.log(`   ${food}: ${price}`);
                });
            }
        } else if (lowerInput.includes('safe') || lowerInput.includes('tip')) {
            this.showSafetyTips();
        } else {
            console.log('\n🤔 I didn\'t understand that. Try using the menu options or ask about:');
            console.log('   • Slang translation');
            console.log('   • Area recommendations');
            console.log('   • Food prices');
            console.log('   • Safety tips');
        }
    }
}

// Start the application
if (require.main === module) {
    const guide = new MumbaiStreetFoodGuide();
    guide.start();
}

module.exports = MumbaiStreetFoodGuide;