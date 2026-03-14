const fs = require('fs');
const files = [
  'src/app/layout.tsx',
  'src/data/team.json',
  'src/data/company.json'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/Hasseeb Civil Works/g, 'Sufi Construction Services');
  content = content.replace(/hasseeb@hasseebcivilworks\.com/g, 'student2ateeb.hussain@gmail.com');
  content = content.replace(/sana@hasseebcivilworks\.com/g, 'student2ateeb.hussain@gmail.com');
  content = content.replace(/omar@hasseebcivilworks\.com/g, 'student2ateeb.hussain@gmail.com');
  content = content.replace(/ayesha@hasseebcivilworks\.com/g, 'student2ateeb.hussain@gmail.com');
  content = content.replace(/info@hasseebcivilworks\.com/g, 'student2ateeb.hussain@gmail.com');
  content = content.replace(/projects@hasseebcivilworks\.com/g, 'student2ateeb.hussain@gmail.com');
  
  content = content.replace(/15\+ years/g, '50+ years');
  content = content.replace(/15 years/g, '50 years');
  content = content.replace(/20\+ years/g, '50+ years');
  
  content = content.replace(/250\+ projects/g, '100000+ projects');
  
  fs.writeFileSync(file, content);
});
console.log('done');
