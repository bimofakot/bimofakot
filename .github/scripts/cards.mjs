// Sumber tunggal tampilan kartu. Dipakai skrip lokal dan workflow potret.
export const P={dark:{pn:'#0f1a2b',ln:'#233247',tx:'#f3f6fa',mu:'#94a3b8'},light:{pn:'#f3f6fa',ln:'#d5dde6',tx:'#09111e',mu:'#52606f'}};
const F="system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif";
export const slugify=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const C={Kasir:'#10b981','Booking GOR':'#f59e0b',Lens:'#8b5cf6','Dev Lab':'#0ea5e9',Setoran:'#14b8a6',StreamStore:'#ef4444','Sayang Rental':'#eab308','Sayang Konveksi':'#ec4899','Mass PDF':'#f43f5e','Mass Print':'#3b82f6','Mass Void':'#a855f7',AdHunter:'#f97316','massbim.my.id':'#0e7490',Blog:'#6366f1','AegisOps SOC':'#64748b','QA Monitor':'#06b6d4'};
export const URLS={Kasir:'https://kasir.massbim.my.id/','Booking GOR':'https://booking.massbim.my.id/',Lens:'https://lens.massbim.my.id/','Dev Lab':'https://lab.massbim.my.id/',Setoran:'https://setoran.massbim.my.id/',StreamStore:'https://streamstore.massbim.my.id/','Mass PDF':'https://github.com/bimofakot/mass-pdf','Mass Print':'https://github.com/bimofakot/mass-print','Mass Void':'https://github.com/bimofakot/mass-void',AdHunter:'https://github.com/bimofakot/AdHunter','Sayang Rental':'https://sayangrental.massbim.my.id/','Sayang Konveksi':'https://sayangkonveksi.massbim.my.id/','massbim.my.id':'https://massbim.my.id/',Blog:'https://blog.massbim.my.id/'};
export const G={Web:[['Kasir','Aplikasi kasir berbasis PWA'],['Booking GOR','Booking lapangan badminton'],['Lens','Audit performa, SEO, dan keamanan web'],['Dev Lab','Simulator interaktif REST API dan HTTP'],['Setoran','Catatan keuangan pribadi dengan grafik real-time'],['StreamStore','Demo landing page akun Netflix Premium']],Android:[['Mass PDF','Pembaca PDF ringan, 100% offline'],['Mass Print','Cetak dari HP tanpa cloud'],['Mass Void','Pembersih penyimpanan, tanpa iklan'],['AdHunter','Pemindai izin dan pemburu iklan']],'Demo Klien':[['Sayang Rental','Demo rental mobil dengan estimasi sewa'],['Sayang Konveksi','Demo konveksi: katalog dan portofolio']],Ekosistem:[['massbim.my.id','Portal utama, katalog, dan jasa Massbim Dev'],['Blog','blog.massbim.my.id']],Internal:[['AegisOps SOC','Audit web dan keamanan (privat)'],['QA Monitor','Otomasi Playwright (privat)']]};
// Kartu yang dipotret otomatis (halaman depan publik)
export const SHOT=['Sayang Rental','Sayang Konveksi','StreamStore','Lens','Dev Lab','massbim.my.id','Blog'];
export const MOBILE_H=148;
const esc=s=>s.replace(/&/g,'&amp;');
const T=(x,y,s,n,c,wt=400,e='')=>`<text x="${x}" y="${y}" font-size="${n}" fill="${c}" font-weight="${wt}" ${e}>${esc(s)}</text>`;
const wrap=(t,n)=>{const r=[];let l='';t.split(' ').forEach(x=>{if((l+' '+x).trim().length>n){r.push(l);l=x}else l=(l+' '+x).trim()});r.push(l);return r};
// img: {d: dataURI desktop, m: dataURI mobile} atau null
export function card(p,[n,s],m,img=null){
 const c=C[n],w=m?200:410,h=m?MOBILE_H:92,priv=!URLS[n],im=img&&(m?img.m:img.d);
 let o=`<defs><clipPath id="k"><rect width="${w}" height="${h}" rx="12"/></clipPath>${im&&!m?'<clipPath id="i"><rect x="274" y="10" width="120" height="72" rx="8"/></clipPath>':''}</defs>`;
 o+=`<rect x=".5" y=".5" width="${w-1}" height="${h-1}" rx="12" fill="${p.pn}" stroke="${p.ln}"/><rect width="${w}" height="${h}" rx="12" fill="${c}" opacity=".10"/>`;
 let nx=m?18:20,ny,dy,lines,ax,ay;
 if(im&&m){o+=`<image href="${im}" width="200" height="56" preserveAspectRatio="xMidYMin slice" clip-path="url(#k)"/><rect y="56" width="200" height="1" fill="${p.ln}"/>`;ny=82;dy=102;lines=wrap(s,24).slice(0,3);ax=184;ay=82}
 else if(im){o+=`<image href="${im}" x="274" y="10" width="120" height="72" preserveAspectRatio="xMidYMin slice" clip-path="url(#i)"/><rect x="274.5" y="10.5" width="119" height="71" rx="8" fill="none" stroke="${p.ln}"/>`;ny=35;dy=59;lines=wrap(s,33).slice(0,2);ax=256;ay=34}
 else{ny=m?34:39;dy=m?58:66;lines=wrap(s,m?24:60).slice(0,m?3:2);ax=w-16;ay=m?34:38}
 o+=`<rect x="0" y="18" width="5" height="${h-36}" rx="2" fill="${c}"/>`+T(nx,ny,n,m?16:18,p.tx,600)+T(ax,ay,priv?'privat':'↗',priv?12:18,c,600,'text-anchor="end"');
 lines.forEach((l,i)=>o+=T(nx,dy+i*(m?16:18),l,m?12.5:13.5,p.mu));
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${F}">${o}</svg>`;
}
