class MumbaiStreetFoodGuide {
    constructor() {
        this.context = this.loadContext();
        this.initializeUI();
        this.initializeSoundControl();
    }

    loadContext() {
        // Comprehensive Mumbai slang and context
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
            },
            culturalPhrases: {
                'mumbai kabhi nahi soti': 'Mumbai never sleeps',
                'spirit of mumbai': 'Handling anything no matter what',
                'local miss hui toh life miss hui': 'Missed train = life trouble'
            }
        };
    }

    initializeUI() {
        this.chatMessages = document.getElementById('chat-messages');
        this.userInput = document.getElementById('user-input');
        this.sendBtn = document.getElementById('send-btn');

        // Event listeners
        this.sendBtn.addEventListener('click', () => this.handleUserMessage());
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleUserMessage();
        });

        // Quick action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const query = btn.getAttribute('data-query');
                this.userInput.value = query;
                this.handleUserMessage();
            });
        });
    }

    initializeSoundControl() {
        this.bgVideo = document.getElementById('bg-video');
        this.bgAudio = document.getElementById('bg-audio');
        this.soundToggle = document.getElementById('sound-toggle');
        this.soundIcon = document.getElementById('sound-icon');
        
        // Set initial state
        this.bgVideo.volume = 0; // Keep video muted, use separate audio
        this.bgAudio.volume = 0.6;
        this.bgAudio.muted = true; // Start muted
        this.updateSoundIcon();
        
        // Show initial sound tip
        setTimeout(() => {
            this.showSoundTip();
        }, 2000);
        
        // Add event listeners
        this.soundToggle.addEventListener('click', () => {
            this.toggleSound();
        });
        
        // Video event listeners
        this.bgVideo.addEventListener('loadstart', () => {
            console.log('Video loading started...');
        });
        
        this.bgVideo.addEventListener('canplay', () => {
            console.log('Video can start playing');
        });
        
        this.bgVideo.addEventListener('playing', () => {
            console.log('Video is playing');
            // Start audio when video starts
            this.syncAudioWithVideo();
        });
        
        this.bgVideo.addEventListener('error', (e) => {
            console.error('Video error:', e);
        });
        
        // Audio event listeners
        this.bgAudio.addEventListener('loadstart', () => {
            console.log('Audio loading started...');
        });
        
        this.bgAudio.addEventListener('canplay', () => {
            console.log('Audio can start playing');
        });
        
        this.bgAudio.addEventListener('error', (e) => {
            console.error('Audio error:', e);
        });
        
        // Force play on any user interaction
        const forcePlay = async () => {
            try {
                await this.bgVideo.play();
                console.log('Video forced to play');
            } catch (error) {
                console.log('Could not force play video:', error);
            }
        };
        
        document.addEventListener('click', forcePlay, { once: true });
        document.addEventListener('keydown', forcePlay, { once: true });
        
        // Try to play immediately
        setTimeout(() => {
            this.bgVideo.play().catch(e => {
                console.log('Initial autoplay failed (normal):', e.message);
            });
        }, 100);
    }

    async syncAudioWithVideo() {
        // Sync audio playback with video
        if (!this.bgVideo.paused && this.bgAudio.paused) {
            try {
                await this.bgAudio.play();
                console.log('Audio synced with video');
            } catch (error) {
                console.log('Audio sync failed:', error);
            }
        }
    }

    showSoundTip() {
        const tip = document.createElement('div');
        tip.innerHTML = '👆 Click to enable sound';
        tip.style.cssText = `
            position: fixed;
            bottom: 130px;
            right: 15px;
            background: rgba(255, 107, 53, 0.9);
            color: white;
            padding: 8px 12px;
            border-radius: 15px;
            z-index: 1002;
            font-size: 12px;
            pointer-events: none;
            animation: bounce 0.5s ease-in-out infinite alternate;
        `;
        
        // Add bounce animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes bounce {
                from { transform: translateY(0px); }
                to { transform: translateY(-5px); }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(tip);
        
        // Remove after 5 seconds or when sound is toggled
        const removeTip = () => {
            if (tip.parentNode) {
                tip.remove();
                style.remove();
            }
        };
        
        setTimeout(removeTip, 5000);
        this.soundToggle.addEventListener('click', removeTip, { once: true });
    }

    async handleUserMessage() {
        const message = this.userInput.value.trim();
        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        this.userInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Process message and respond
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.processMessage(message);
            this.addMessage(response, 'bot');
        }, 1000);
    }

    addMessage(content, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = content;
        
        messageDiv.appendChild(contentDiv);
        this.chatMessages.appendChild(messageDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message';
        typingDiv.id = 'typing-indicator';
        
        const typingContent = document.createElement('div');
        typingContent.className = 'typing-indicator';
        typingContent.innerHTML = `
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        
        typingDiv.appendChild(typingContent);
        this.chatMessages.appendChild(typingDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    processMessage(message) {
        const lowerMessage = message.toLowerCase();

        // Slang translation
        if (lowerMessage.includes('mean') || lowerMessage.includes('what is') || lowerMessage.includes('what does')) {
            return this.handleSlangQuery(message);
        }

        // Area recommendations
        if (lowerMessage.includes('where') || lowerMessage.includes('area') || lowerMessage.includes('recommend')) {
            return this.handleAreaQuery(message);
        }

        // Price queries
        if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('much')) {
            return this.handlePriceQuery(message);
        }

        // Safety tips
        if (lowerMessage.includes('safe') || lowerMessage.includes('tip')) {
            return this.getSafetyTips();
        }

        // Travel/train queries
        if (lowerMessage.includes('train') || lowerMessage.includes('local') || lowerMessage.includes('rush') || 
            lowerMessage.includes('peak') || lowerMessage.includes('utarne') || lowerMessage.includes('chadne')) {
            return this.handleTravelQuery(message);
        }

        // Default response with suggestions
        return this.getDefaultResponse();
    }

    handleSlangQuery(message) {
        const lowerMessage = message.toLowerCase();
        const foundTerms = [];

        // Check for exact phrase matches first
        Object.keys(this.context.slang).forEach(term => {
            if (lowerMessage.includes(term)) {
                foundTerms.push(`<strong>"${term}"</strong> means: ${this.context.slang[term]}`);
            }
        });

        // Check for cultural phrases
        if (this.context.culturalPhrases) {
            Object.keys(this.context.culturalPhrases).forEach(phrase => {
                if (lowerMessage.includes(phrase)) {
                    foundTerms.push(`<strong>"${phrase}"</strong> means: ${this.context.culturalPhrases[phrase]}`);
                }
            });
        }

        if (foundTerms.length > 0) {
            return `🗣️ <strong>Mumbai Slang Translation:</strong><br><br>${foundTerms.join('<br><br>')}`;
        }

        return `🤔 I didn't find any Mumbai slang in your message. Try asking about terms like:<br><br>• "What does bindaas mean?"<br>• "Scene kya hai meaning?"<br>• "What is tapori?"<br>• "Cutting chai kya hai?"<br>• "Apun ka matlab?"`;
    }

    handleAreaQuery(message) {
        const lowerMessage = message.toLowerCase();
        const areas = Object.keys(this.context.areas);
        const foundArea = areas.find(area => lowerMessage.includes(area));

        if (foundArea) {
            const recommendations = this.context.areas[foundArea];
            let response = `📍 <strong>Top recommendations for ${foundArea.charAt(0).toUpperCase() + foundArea.slice(1)}:</strong><br><br>`;
            
            recommendations.forEach((food, index) => {
                const price = this.context.prices[food.toLowerCase()] || 'Price varies';
                response += `${index + 1}. <strong>${food}</strong> - ${price}<br>`;
            });

            return response;
        }

        return `📍 <strong>Popular Areas:</strong><br><br>• <strong>Chowpatty</strong> - Beach vibes, tourist-friendly<br>• <strong>Dadar</strong> - Authentic local experience<br>• <strong>Juhu</strong> - Trendy options<br>• <strong>Bandra</strong> - Modern street food<br>• <strong>Matunga</strong> - South Indian specialties<br><br>Ask about a specific area!`;
    }

    handlePriceQuery(message) {
        const lowerMessage = message.toLowerCase();
        const foods = Object.keys(this.context.prices);
        const foundFood = foods.find(food => lowerMessage.includes(food));

        if (foundFood) {
            return `💰 <strong>${foundFood.charAt(0).toUpperCase() + foundFood.slice(1)}:</strong> ${this.context.prices[foundFood]}`;
        }

        let response = `💰 <strong>Common Street Food Prices (2024):</strong><br><br>`;
        Object.entries(this.context.prices).forEach(([food, price]) => {
            response += `• <strong>${food.charAt(0).toUpperCase() + food.slice(1)}:</strong> ${price}<br>`;
        });

        return response;
    }

    getSafetyTips() {
        return `🛡️ <strong>Safety Tips for Mumbai Street Food:</strong><br><br>• Look for crowded stalls (high turnover = fresh food)<br>• Avoid water-based items during monsoon<br>• Stick to fried items if you have a sensitive stomach<br>• Always carry cash, most vendors don't accept cards<br>• Best time: Evening 5-9 PM when food is freshest<br>• Don't touch food with hands unless eating<br>• Vendors appreciate when you know local terms`;
    }

    handleTravelQuery(message) {
        const lowerMessage = message.toLowerCase();
        
        // Check for peak hours
        if (lowerMessage.includes('8') || lowerMessage.includes('9') || lowerMessage.includes('morning') || 
            lowerMessage.includes('6') || lowerMessage.includes('7') || lowerMessage.includes('evening')) {
            return `🚆 <strong>Peak Hour Alert!</strong><br><br>• Peak hours: 8-11 AM, 6-9 PM<br>• Trains are extremely crowded<br>• Missing a train causes major delays<br>• Personal space is minimal<br><br><strong>Local Phrases:</strong><br>• "Utarne ka hai!" - I need to get down<br>• "Adjust kar na" - Please make space<br>• "Rush hai" - Too crowded`;
        }

        // General travel advice
        return `🚆 <strong>Mumbai Local Train Guide:</strong><br><br>• <strong>Fast trains</strong> skip small stations<br>• <strong>Peak hours:</strong> 8-11 AM, 6-9 PM<br>• Crowding is expected and normal<br>• "Window seat mila" = lucky moment!<br><br><strong>Travel Slang:</strong><br>• "Fast hai kya?" - Is this a fast train?<br>• "Chadne ka hai" - I want to board<br>• "Rush hai" - Too crowded`;
    }

    getDefaultResponse() {
        return `🍛 <strong>Bindaas! I'm your Mumbai guide!</strong><br><br>Ask me about:<br><br>🗣️ <strong>Slang:</strong> "What does jhakaas mean?"<br>📍 <strong>Areas:</strong> "Where to eat in Bandra?"<br>💰 <strong>Prices:</strong> "How much is vada pav?"<br>🚆 <strong>Local Trains:</strong> "Rush hai kya?"<br>🛡️ <strong>Tips:</strong> "Safety tips for street food"<br><br>Scene kya hai? Just ask naturally, bhai!`;
    }

    toggleSound() {
        // Toggle audio mute state (not video)
        this.bgAudio.muted = !this.bgAudio.muted;
        
        // Ensure audio is playing when unmuting
        if (!this.bgAudio.muted) {
            if (this.bgAudio.paused) {
                this.bgAudio.play().catch(e => {
                    console.log('Audio play failed on unmute:', e);
                });
            }
            console.log('🔊 AUDIO ENABLED - Volume:', this.bgAudio.volume);
        } else {
            console.log('🔇 AUDIO MUTED');
        }
        
        this.updateSoundIcon();
        
        // Visual feedback
        this.soundToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.soundToggle.style.transform = 'scale(1)';
        }, 150);
        
        // Show temporary notification
        this.showSoundNotification();
    }

    showSoundNotification() {
        const notification = document.createElement('div');
        notification.textContent = this.bgAudio.muted ? '🔇 Audio Muted' : '🔊 Audio Enabled';
        notification.style.cssText = `
            position: fixed;
            bottom: 80px;
            right: 20px;
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 10px 15px;
            border-radius: 20px;
            z-index: 1001;
            font-size: 14px;
            pointer-events: none;
            transition: opacity 0.3s;
        `;
        
        document.body.appendChild(notification);
        
        // Fade out and remove
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 1500);
    }

    updateSoundIcon() {
        if (this.bgAudio.muted) {
            this.soundIcon.textContent = '🔇';
            this.soundToggle.classList.add('muted');
            this.soundToggle.title = 'Click to Enable Audio';
        } else {
            this.soundIcon.textContent = '🔊';
            this.soundToggle.classList.remove('muted');
            this.soundToggle.title = 'Click to Mute Audio';
        }
    }
}

// Initialize the app when page loads
document.addEventListener('DOMContentLoaded', () => {
    new MumbaiStreetFoodGuide();
});