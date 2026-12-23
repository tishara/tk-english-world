// Combine Next's statically rendered React hero with the existing editable static sections.
import {readFileSync as read, writeFileSync as write,cpSync,rmSync} from 'node:fs'
const sections=read('sections.html','utf8')
const page=read('out/index.html','utf8')
  .replace('<html>', '<html lang="en">')
  .replace('</head>', '<link rel="stylesheet" href="style.css?v=stars2"><link rel="stylesheet" href="adventure.css?v=scene1"><link rel="stylesheet" href="stars.css?v=stars3"></head>')
  .replace('<body>', '<body><div style="overflow-x:clip"><main><div id="top"></div><div id="journey">')
  .replace('<script id="__NEXT_DATA__"',sections+'<script src="motion.js?v=stars2"></script><script src="stars.js?v=stars2"></script><script id="__NEXT_DATA__"')
if(!page.includes('id="journey"')||!page.includes('id="about"'))throw Error('Check the Next output wrapper')
write('../index.html',page)
rmSync('../_next',{recursive:true,force:true})
cpSync('out/_next','../_next',{recursive:true})
