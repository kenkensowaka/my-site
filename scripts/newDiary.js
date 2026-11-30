#!/usr/bin/env node
const fs = require('fs').promises;
const path = require('path');

function pad(n){return n<10? '0'+n: ''+n}

function parseDate(input){
  if(!input) return new Date();
  // accept YYYY-MM-DD, YYYY/MM/DD, YYYYMMDD
  const m = input.match(/^(\d{4})[-\/]?(\d{2})[-\/]?(\d{2})$/);
  if(m) return new Date(`${m[1]}-${m[2]}-${m[3]}`);
  const d = new Date(input);
  if(!isNaN(d)) return d;
  throw new Error('Invalid date: ' + input);
}

function usage(){
  console.log('Usage: node scripts/newDiary.js --date 2026-06-01 --title "タイトル" [--force] image1.jpg image2.png');
}

(async ()=>{
  try{
    const args = process.argv.slice(2);
    if(args.length===0){ usage(); process.exit(1); }
    let dateArg = null, title = null, force=false;
    const images = [];
    for(let i=0;i<args.length;i++){
      const a = args[i];
      if(a==='--date'){ dateArg = args[++i]; continue; }
      if(a==='--title'){ title = args[++i]; continue; }
      if(a==='--force'){ force = true; continue; }
      if(a==='-h' || a==='--help'){ usage(); process.exit(0); }
      images.push(a);
    }
    const date = parseDate(dateArg);
    const year = date.getFullYear();
    const mm = pad(date.getMonth()+1);
    const dd = pad(date.getDate());
    const short = `${mm}${dd}`;
    const yyyy_mmdd = `${year}-${mm}-${dd}`;

    if(!title){
      console.log('No title provided. Use --title "タイトル"');
      process.exit(1);
    }

    const diaryDir = path.join(__dirname, '..', 'src', 'diary', String(year));
    const diaryFile = path.join(diaryDir, `${short}.md`);
    const imagesDstDir = path.join(__dirname, '..', 'src', 'images', 'diary', String(year), short);

    await fs.mkdir(diaryDir, { recursive: true });
    await fs.mkdir(imagesDstDir, { recursive: true });

    // If file exists and not force, abort
    try{
      await fs.access(diaryFile);
      if(!force){
        console.error('Diary file already exists:', diaryFile, '\nUse --force to overwrite');
        process.exit(1);
      }
    }catch(e){ /* not exists */ }

    // Copy images
    const embedded = [];
    for(const img of images){
      const src = path.resolve(img);
      const base = path.basename(src);
      const dst = path.join(imagesDstDir, base);
      try{
        await fs.copyFile(src, dst);
        embedded.push(`/images/diary/${year}/${short}/${base}`);
        console.log('Copied', src, '->', dst);
      }catch(e){
        console.warn('Failed to copy', src, e.message);
      }
    }

    // Build markdown content
    let md = `---\nlayout: post.njk\ntitle: "${title.replace(/"/g,'\"')}"\ndate: ${yyyy_mmdd}\n---\n\n`;
    if(embedded.length){
      for(const p of embedded){
        md += `![](${p})\n\n`;
      }
    }
    md += '\n';

    await fs.writeFile(diaryFile, md, 'utf8');
    console.log('Wrote', diaryFile);
    console.log('Done. You can now run: npm run build');
  }catch(err){
    console.error(err);
    process.exit(1);
  }
})();
