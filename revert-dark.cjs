const fs = require('fs');
const path = require('path');

const walk = (dir, done) => {
  let results = [];
  fs.readdir(dir, (err, list) => {
    if (err) return done(err);
    let pending = list.length;
    if (!pending) return done(null, results);
    list.forEach((file) => {
      file = path.resolve(dir, file);
      fs.stat(file, (err, stat) => {
        if (stat && stat.isDirectory()) {
          walk(file, (err, res) => {
            results = results.concat(res);
            if (!--pending) done(null, results);
          });
        } else {
          if (file.endsWith('.tsx')) results.push(file);
          if (!--pending) done(null, results);
        }
      });
    });
  });
};

const replacements = [
  // First handle cases that mapped text-white to text-gray-900 
  // ONLY if it isn't part of primary button or something.
  // Actually, I can just use a slightly loose replacement. 
  // Let's do token replacements for text colors first:
  { regex: /text-gray-200/g, replace: 'TOKEN_TEXT_700' },
  { regex: /text-gray-300/g, replace: 'TOKEN_TEXT_600' },
  { regex: /text-gray-400/g, replace: 'TOKEN_TEXT_500' },
  { regex: /text-gray-500/g, replace: 'TOKEN_TEXT_400' },
  
  // Now replace inverted backgrounds
  { regex: /bg-gray-900/g, replace: 'bg-white' },
  { regex: /bg-black/g, replace: 'bg-gray-50/50' },
  { regex: /bg-gray-800/g, replace: 'bg-gray-50' },
  
  // Borders
  { regex: /border-gray-800/g, replace: 'border-gray-100' },
  { regex: /border-gray-700/g, replace: 'border-gray-200' },
  
  // text-white -> text-gray-900 (except when part of bg-primary-600 logic, but it's hard to regex)
  // Let's just do text-white to text-gray-900 generally, then fix the specific ones manually
  { regex: /text-white/g, replace: 'text-gray-900' },
  
  // Map tokens back to text-gray-X
  { regex: /TOKEN_TEXT_700/g, replace: 'text-gray-700' },
  { regex: /TOKEN_TEXT_600/g, replace: 'text-gray-600' },
  { regex: /TOKEN_TEXT_500/g, replace: 'text-gray-500' },
  { regex: /TOKEN_TEXT_400/g, replace: 'text-gray-400' },
  
  // hover states
  { regex: /hover:bg-gray-800/g, replace: 'hover:bg-gray-50' },
  { regex: /hover:bg-gray-700/g, replace: 'hover:bg-gray-100' },
  { regex: /hover:text-white/g, replace: 'hover:text-gray-900' },
  { regex: /hover:text-gray-200/g, replace: 'hover:text-gray-700' },
];

walk('./src', (err, results) => {
  if (err) throw err;
  results.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    replacements.forEach(({regex, replace}) => {
      content = content.replace(regex, replace);
    });
    
    fs.writeFileSync(file, content);
  });
  console.log('Done reverting files');
});
