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
  { regex: /bg-white/g, replace: 'bg-gray-900' },
  { regex: /bg-gray-50\/50/g, replace: 'bg-black' },
  { regex: /bg-gray-50/g, replace: 'bg-gray-800' },
  { regex: /bg-gray-100/g, replace: 'bg-gray-800' },
  { regex: /border-gray-100/g, replace: 'border-gray-800' },
  { regex: /border-gray-200/g, replace: 'border-gray-700' },
  { regex: /border-gray-50/g, replace: 'border-gray-800' },
  { regex: /text-gray-900/g, replace: 'text-white' },
  { regex: /text-gray-700/g, replace: 'text-gray-200' },
  { regex: /text-gray-600/g, replace: 'text-gray-300' },
  { regex: /text-gray-500/g, replace: 'text-gray-400' },
  { regex: /text-gray-400/g, replace: 'text-gray-500' },
  { regex: /hover:bg-gray-50/g, replace: 'hover:bg-gray-800' },
  { regex: /hover:bg-gray-100/g, replace: 'hover:bg-gray-700' },
  { regex: /hover:text-gray-900/g, replace: 'hover:text-white' },
  { regex: /hover:text-gray-700/g, replace: 'hover:text-gray-200' },
];

walk('./src', (err, results) => {
  if (err) throw err;
  results.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // special handling for Button text-white on primary
    // It's going to be tricky if we blindly replace.
    // Wait, the primary button is bg-primary-600 text-white. Our regex doesn't touch text-white.
    // That's perfect.
    
    // But wait, what about the desktop sidebar border?
    // Let's just apply the regexes.
    replacements.forEach(({regex, replace}) => {
      content = content.replace(regex, replace);
    });
    
    fs.writeFileSync(file, content);
  });
  console.log('Done converting files');
});
