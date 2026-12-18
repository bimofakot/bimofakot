// Potret halaman depan situs tiap bulan, lalu sisipkan ke kartu. Jika gagal, kartu memakai versi teks.
import fs from 'fs';import {chromium} from 'playwright';import sharp from 'sharp';
import {P,card,G,URLS,SHOT,slugify} from './cards.mjs';
const all=Object.values(G).flat();
async function capture(page,url){try{await page.goto(url,{waitUntil:'networkidle',timeout:30000});await page.waitForTimeout(1500);return await page.screenshot({type:'png'})}catch(e){console.log('gagal',url,e.message);return null}}
const uri=b=>'data:image/jpeg;base64,'+b.toString('base64');
export async function thumbs(png){if(!png)return null;
 const d=await sharp(png).resize(240,150,{fit:'cover',position:'top'}).jpeg({quality:60,mozjpeg:true}).toBuffer();
 const m=await sharp(png).resize(400,112,{fit:'cover',position:'top'}).jpeg({quality:60,mozjpeg:true}).toBuffer();
 return {d:uri(d),m:uri(m)}}
export function write(out,n,img){const c=all.find(x=>x[0]===n);
 for(const t in P)for(const [dv,m] of [['desktop',0],['mobile',1]])fs.writeFileSync(`${out}/card-${slugify(n)}-${dv}-${t}.svg`,card(P[t],c,m,img))}
async function main(){fs.mkdirSync('out',{recursive:true});
 const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:800}});
 for(const n of SHOT){const img=await thumbs(await capture(pg,URLS[n]));console.log(n,img?'ok':'teks');write('out',n,img)}
 await b.close()}
if(process.argv[1].endsWith('shots.mjs'))main();
