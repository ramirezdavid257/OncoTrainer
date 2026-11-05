import * as fs from 'fs';
const data = JSON.parse(fs.readFileSync('scripts/detailed-19-pieces.json', 'utf8'));
const item = data.find((x: any) => x.question.id.startsWith('93e63682'));
console.log('Question 93e63682:');
console.log('Title:', item.question.title);
console.log('Events:', JSON.stringify(item.events, null, 2));
