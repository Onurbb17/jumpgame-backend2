const fs = require('fs');
const path = require('path');

// Hedef klasörleri oluştur
if (!fs.existsSync('api')) fs.mkdirSync('api');
if (!fs.existsSync('public')) fs.mkdirSync('public');

// Backend dosyasını taşı (shopify-score-api.js -> api/score.js)
fs.renameSync('shopify-score-api.js', path.join('api', 'score.js'));

// Oyun dosyalarını public klasörüne taşı
const publicFiles = ['index.html', 'game.js', 'leaderboard.js', 'api.js', 'style.css'];
publicFiles.forEach(file => {
  if (fs.existsSync(file)) {
    fs.renameSync(file, path.join('public', file));
  }
});

console.log('Dönüştürme tamamlandı!\n');
console.log('Yeni dosya yapısı:');
console.log(`
jumgame-backendd/
├── api/
│   └── score.js
├── public/
│   ├── index.html
│   ├── game.js
│   ├── leaderboard.js
│   ├── api.js
│   ├── style.css
│   └── (varsa diğer statik dosyalar)
├── package.json
└── (diğer dosyalar)
`);