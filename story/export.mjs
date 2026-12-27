// Combine Next's statically rendered React hero with the existing editable static sections.
import {readFileSync as read, writeFileSync as write,cpSync,rmSync} from 'node:fs'
const sections=read('sections.html','utf8')
const page=read('out/index.html','utf8')
  .replace('<html>', '<html lang="en">')
  .replace('</head>', '<link rel="preload" as="image" href="images/board.webp"><link rel="stylesheet" href="style.css?v=classgrade3"><link rel="stylesheet" href="adventure.css?v=fly1"><link rel="stylesheet" href="stars.css?v=reel1"><link rel="stylesheet" href="site-nav.css?v=1"></head>')
  .replace('<body>', '<body><div style="overflow-x:clip"><main><div id="top"></div><div id="journey">')
  .replace('<script id="__NEXT_DATA__"',sections+'<script src="courses.js?v=1"></script><script src="cutout.js?v=1"></script><script src="unicorn.js?v=fly3"></script><script src="arrival.js?v=1"></script><script src="motion.js?v=classgrade3"></script><script src="voices.js?v=fix2"></script><script src="stars.js?v=reel1"></script><script src="site-nav.js?v=5"></script><script id="__NEXT_DATA__"')
if(!page.includes('id="journey"')||!page.includes('id="about"'))throw Error('Check the Next output wrapper')
write('../index.html',page)
rmSync('../_next',{recursive:true,force:true})
cpSync('out/_next','../_next',{recursive:true})
