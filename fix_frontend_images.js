const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/ABHIJEET/Desktop/Tour-Travel/website/src/pages';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  let updated = false;

  const regex1 = /([a-zA-Z0-9_]+)\.image\s*&&\s*\1\.image\.startsWith\('http'\)\s*\?\s*\1\.image\s*:\s*(`[^`]+`|"[^"]+")/g;
  const regex2 = /([a-zA-Z0-9_]+)\.image\.startsWith\('http'\)\s*\?\s*\1\.image\s*:\s*(`[^`]+`|"[^"]+")/g;

  if (regex1.test(content)) {
    content = content.replace(regex1, (match, obj, fallback) => {
      return `${obj}.image ? (${obj}.image.startsWith('http') ? ${obj}.image : \`http://localhost:5000/uploads/\${${obj}.image}\`) : ${fallback}`;
    });
    updated = true;
  }
  
  if (regex2.test(content)) {
    content = content.replace(regex2, (match, obj, fallback) => {
      return `${obj}.image ? (${obj}.image.startsWith('http') ? ${obj}.image : \`http://localhost:5000/uploads/\${${obj}.image}\`) : ${fallback}`;
    });
    updated = true;
  }

  if (updated) {
    fs.writeFileSync(filePath, content);
    console.log('Updated ' + file);
  }
});
