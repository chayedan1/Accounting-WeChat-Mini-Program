const fs = require('fs');
const path = require('path');

const hex = '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000b4944415478da63600000000200017375010e0000000049454e44ae426082';
const buffer = Buffer.from(hex, 'hex');

const dir = 'static/tabbar';
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

const icons = [
  'home.png', 'home-active.png',
  'record.png', 'record-active.png',
  'stats.png', 'stats-active.png',
  'mine.png', 'mine-active.png'
];

icons.forEach(icon => {
  fs.writeFileSync(path.join(dir, icon), buffer);
});

console.log('All icons generated successfully.');
