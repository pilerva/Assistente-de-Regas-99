// Gera index-unico.html: tudo (HTML + CSS + JS) em um só arquivo, com indentação e comentários removidos.
// Uso: node build.js
const fs = require('fs');
const lerJs = f => fs.readFileSync(f, 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//')).join('\n');
const lerCss = f => fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').split('\n').map(l => l.trim()).filter(Boolean).join('\n');
let h = fs.readFileSync('index.html', 'utf8');
h = h.replace(/<link rel="stylesheet" href="([^"]+)">/, (_, f) => '<style>\n' + lerCss(f) + '\n</style>');
const js = [];
h = h.replace(/<script src="([^"]+)"><\/script>\n?/g, (_, f) => { js.push(lerJs(f)); return ''; });
h = h.replace('</body>', '<script>\n' + js.join('\n') + '\n</script>\n</body>');
fs.writeFileSync('index-unico.html', h);
console.log('index-unico.html', Math.round(h.length / 1024) + ' KB');
