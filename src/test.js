const MumbaiStreetFoodGuide = require('./index.js');

console.log('🧪 Testing Mumbai Street Food Guide...\n');

// Test context loading
const guide = new MumbaiStreetFoodGuide();

// Test slang translation
console.log('1. Testing slang translation:');
const translations = guide.translateSlang('vada pav bhaiya');
console.log('   Input: "vada pav bhaiya"');
console.log('   Output:', translations);

// Test recommendations
console.log('\n2. Testing area recommendations:');
const recommendations = guide.getRecommendations('dadar');
console.log('   Area: Dadar');
console.log('   Recommendations:', recommendations);

// Test price info
console.log('\n3. Testing price information:');
const price = guide.getPriceInfo('vada pav');
console.log('   Food: Vada Pav');
console.log('   Price:', price);

// Test safety tips
console.log('\n4. Testing safety tips:');
const tips = guide.getSafetyTips();
console.log('   Tips count:', tips.length);
console.log('   First tip:', tips[0]);

console.log('\n✅ All tests completed successfully!');
console.log('Run "npm start" to start the interactive guide.');