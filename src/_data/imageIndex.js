const fs = require('fs');
const path = require('path');

module.exports = () => {
  const imagesDir = path.join(__dirname, '..', 'images');
  const map = {};

  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        walk(full);
      } else if (e.isFile()) {
        const rel = path.relative(imagesDir, full).split(path.sep);
        // rel example: ['diary','2026','0214','img1.jpg']
        if (rel.length < 2) continue;
        const dirKey = '/' + rel.slice(0, -1).join('/');
        const ext = path.extname(e.name).toLowerCase();
        if (!['.jpg', '.jpeg', '.png', '.gif', '.webp', '.heic'].includes(ext)) continue;
        map[dirKey] = map[dirKey] || [];
        map[dirKey].push(e.name);
      }
    }
  }

  if (fs.existsSync(imagesDir)) walk(imagesDir);

  Object.keys(map).forEach(k => {
    map[k].sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
  });
  return map;
};
