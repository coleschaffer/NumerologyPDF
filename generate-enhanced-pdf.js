const fs = require('fs');
const path = require('path');
const { buildPersonData } = require('./load-content.js');

// ── Person Input ──────────────────────────────────────────────
const P = {
  firstName: 'Sarah',
  birthDate: 'August 22, 1993',
  numbers: { lifePath: 7, expression: 3, soulUrge: 9, birthday: 22, personality: 5, maturity: 1 },
  personalYear: 4,
};

// ── Load All Content ──────────────────────────────────────────
const D = buildPersonData(P);

// ── Section Colors (static) ───────────────────────────────────
const SC={lifePath:{p:'#d4af37',bg:'rgba(212,175,55,0.06)',b:'rgba(212,175,55,0.3)'},expression:{p:'#c084fc',bg:'rgba(192,132,252,0.06)',b:'rgba(192,132,252,0.3)'},soulUrge:{p:'#f472b6',bg:'rgba(244,114,182,0.06)',b:'rgba(244,114,182,0.3)'},birthday:{p:'#60a5fa',bg:'rgba(96,165,250,0.06)',b:'rgba(96,165,250,0.3)'},personality:{p:'#34d399',bg:'rgba(52,211,153,0.06)',b:'rgba(52,211,153,0.3)'},maturity:{p:'#fbbf24',bg:'rgba(251,191,36,0.06)',b:'rgba(251,191,36,0.3)'},relationship:{p:'#fb923c',bg:'rgba(251,146,60,0.06)',b:'rgba(251,146,60,0.3)'},career:{p:'#a78bfa',bg:'rgba(167,139,250,0.06)',b:'rgba(167,139,250,0.3)'},lucky:{p:'#2dd4bf',bg:'rgba(45,212,191,0.06)',b:'rgba(45,212,191,0.3)'},yearAhead:{p:'#e879f9',bg:'rgba(232,121,249,0.06)',b:'rgba(232,121,249,0.3)'}};

// ── SVG Icons ─────────────────────────────────────────────────
const ICONS={
  search:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  cpu:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
  penLine:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  heart:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
};

// ── Build careers with resolved icons ─────────────────────────
const CARS = D.lifePath.careers.map(c => ({
  icon: ICONS[c.iconKey] || ICONS.search,
  title: c.title,
  desc: c.desc,
}));

// ── Helper Functions ──────────────────────────────────────────
function geo(op=0.03){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:500px;height:500px;opacity:${op};pointer-events:none"><circle cx="200" cy="200" r="150" fill="none" stroke="#d4af37" stroke-width="0.5"/><circle cx="200" cy="200" r="120" fill="none" stroke="#d4af37" stroke-width="0.5"/><circle cx="200" cy="200" r="90" fill="none" stroke="#d4af37" stroke-width="0.5"/><circle cx="200" cy="200" r="60" fill="none" stroke="#d4af37" stroke-width="0.3"/><polygon points="200,50 340,270 60,270" fill="none" stroke="#d4af37" stroke-width="0.5"/><polygon points="200,350 60,130 340,130" fill="none" stroke="#d4af37" stroke-width="0.5"/><line x1="200" y1="50" x2="200" y2="350" stroke="#d4af37" stroke-width="0.3"/><line x1="60" y1="130" x2="340" y2="270" stroke="#d4af37" stroke-width="0.3"/><line x1="60" y1="270" x2="340" y2="130" stroke="#d4af37" stroke-width="0.3"/><circle cx="200" cy="200" r="5" fill="#d4af37" opacity="0.3"/></svg>`;}
function sh(t,s,c){return `<div class="sh" style="border-color:${c}"><div style="color:${c};font-size:10px">&#x2666;</div><h1 class="st" style="color:${c}">&#x2726; ${t} &#x2726;</h1><p class="ss">${s}</p></div>`;}
function nb(n,sz=60,c='#d4af37'){return `<div style="display:inline-flex;align-items:center;justify-content:center;width:${sz}px;height:${sz}px;position:relative"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" style="position:absolute;top:0;left:0"><circle cx="${sz/2}" cy="${sz/2}" r="${sz/2-2}" fill="none" stroke="${c}" stroke-width="2"/></svg><span style="color:${c};font-family:'Cinzel',serif;font-size:${Math.round(sz*0.4)}px;font-weight:600;position:relative;z-index:1">${n}</span></div>`;}
function jb(ps,c){return `<div class="jb" style="border-left:3px solid ${c};background:${c}11"><div style="color:${c};font-family:'Cinzel',serif;font-size:10px;letter-spacing:2px;margin-bottom:6px;text-transform:uppercase">Questions to Journal</div>${ps.map(p=>`<div style="color:#b0b0c8;font-size:10.5px;margin-bottom:5px;padding-left:14px;position:relative"><span style="position:absolute;left:0;color:${c}">&#x270E;</span>${p}</div>`).join('')}</div>`;}
function pg(id=''){return `<div class="page" id="${id}"><div class="pbg"></div><div class="no"></div>${geo()}<div class="ctl"></div><div class="ctr"></div><div class="cbl"></div><div class="cbr"></div><div class="pc">`;}
function epg(){return `</div></div>`;}
function co(title,text,color,bg='rgba(15,15,35,0.5)'){return `<div class="co" style="border-color:${color};background:${bg}"><div class="cot" style="color:${color}">${title}</div><div class="cox">${text}</div></div>`;}
function cc(h,s=''){return `<div class="cc" style="${s}">${h}</div>`;}
function compatColor(v){return v==='Very High'?'#34d399':v==='High'?'#a3e635':v==='Medium'?'#fbbf24':'#f87171';}
function compatBg(v){return v==='Very High'?'rgba(52,211,153,0.18)':v==='High'?'rgba(163,230,53,0.15)':v==='Medium'?'rgba(251,191,36,0.14)':'rgba(248,113,113,0.15)';}
function compatCell(v){return `<td style="color:${compatColor(v)};background:${compatBg(v)};font-weight:500;border-radius:4px">${v}</td>`;}

// ── TOC Items ─────────────────────────────────────────────────
const tocItems=[
  {n:'00',t:'How to Read This Blueprint',d:'Your guide to getting the most from this reading',c:'#d4af37',id:'how-to-read'},
  {n:'01',t:'Your Core Numbers',d:`The 6 foundational numbers that define ${D.firstName}'s identity`,c:'#d4af37',id:'core-numbers'},
  {n:'02',t:'Life Path Number',d:`${D.firstName}'s primary vibration and the blueprint of the journey`,c:SC.lifePath.p,id:'life-path'},
  {n:'03',t:'Expression Number',d:`How ${D.firstName} presents natural talents to the world`,c:SC.expression.p,id:'expression'},
  {n:'04',t:'Soul Urge Number',d:`${D.firstName}'s deepest desires and hidden motivations`,c:SC.soulUrge.p,id:'soul-urge'},
  {n:'05',t:'Birthday & Personality',d:`${D.firstName}'s special gift + how the world perceives ${D.firstName}`,c:SC.birthday.p,id:'birthday'},
  {n:'06',t:'Maturity Number',d:`The person ${D.firstName} is becoming`,c:SC.maturity.p,id:'maturity-page'},
  {n:'07',t:'Your Unique Combination',d:`How ${D.firstName}'s numbers interact to form a rare archetype`,c:'#e879f9',id:'unique-combo'},
  {n:'08',t:'Relationship Matrix',d:'Compatibility across love, family, and friendship',c:SC.relationship.p,id:'relationship'},
  {n:'09',t:'Career & Purpose',d:`The path ${D.firstName} was designed for`,c:SC.career.p,id:'career'},
  {n:'10',t:'Lucky Numbers & Colors',d:`${D.firstName}'s personal power symbols and timing`,c:SC.lucky.p,id:'lucky'},
  {n:'11',t:'Year Ahead Forecast',d:'Personal year cycle and what it means',c:SC.yearAhead.p,id:'year-ahead'},
  {n:'12',t:'Numerology Dashboard',d:'All 6 core numbers at a glance',c:'#d4af37',id:'dashboard'},
  {n:'13',t:'Quick Reference Card',d:'Print-friendly summary to pin up',c:'#d4af37',id:'quick-ref'},
];

// ── HTML Template ─────────────────────────────────────────────
const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<style>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
@page{size:612px 792px;margin:0}
body{font-family:'Cormorant Garamond','Georgia',serif;color:#e0e0ef;background:#050510;font-size:12px;line-height:1.55;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:612px;height:792px;position:relative;overflow:hidden;page-break-after:always;background:#050510}
.pbg{position:absolute;top:0;left:0;right:0;bottom:0;background:radial-gradient(ellipse at 20% 20%,rgba(26,10,46,0.4) 0%,transparent 50%),radial-gradient(ellipse at 80% 80%,rgba(10,22,40,0.3) 0%,transparent 50%),radial-gradient(ellipse at 50% 50%,rgba(212,175,55,0.02) 0%,transparent 70%),linear-gradient(180deg,#0a0a1a 0%,#050510 50%,#0a0a1a 100%);pointer-events:none}
.no{position:absolute;top:0;left:0;right:0;bottom:0;opacity:0.015;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");background-size:256px;pointer-events:none}
.pc{position:relative;z-index:2;padding:32px 44px 40px;height:100%;display:flex;flex-direction:column}
.ctl,.ctr,.cbl,.cbr{position:absolute;width:35px;height:35px;border-color:rgba(212,175,55,0.15);z-index:3}
.ctl{top:22px;left:22px;border-top:1px solid;border-left:1px solid}.ctr{top:22px;right:22px;border-top:1px solid;border-right:1px solid}.cbl{bottom:22px;left:22px;border-bottom:1px solid;border-left:1px solid}.cbr{bottom:22px;right:22px;border-bottom:1px solid;border-right:1px solid}
.sh{text-align:center;padding-bottom:10px;margin-bottom:12px;border-top:1px solid;padding-top:8px}
.st{font-family:'Cinzel',serif;font-size:20px;font-weight:600;letter-spacing:3px;text-transform:uppercase;margin:0}
.ss{font-family:'Cormorant Garamond',serif;font-size:12px;color:#9090a8;font-style:italic;margin-top:2px}
.nb{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:2px solid;background:transparent;font-family:'Cinzel',serif;font-size:24px;font-weight:600}
.cc{background:rgba(15,15,35,0.6);border:1px solid rgba(212,175,55,0.12);border-radius:10px;padding:12px 16px;margin-bottom:8px}
.co{border-left:3px solid;padding:8px 12px;margin-bottom:8px;border-radius:0 8px 8px 0;background:rgba(15,15,35,0.5)}
.cot{font-family:'Inter',sans-serif;font-size:8.5px;letter-spacing:2px;text-transform:uppercase;margin-bottom:3px}
.cox{font-size:11px;color:#c0c0d8;line-height:1.5}
.jb{margin-top:10px;padding:10px 14px;border-radius:0 8px 8px 0}
.bt{font-size:11.5px;color:#c0c0d8;line-height:1.55;margin-bottom:8px}
h2{font-family:'Cinzel',serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin-bottom:6px}
.tp{display:inline-block;font-family:'Inter',sans-serif;font-size:8.5px;letter-spacing:1px;padding:2px 8px;border-radius:20px;border:1px solid;margin-right:3px}
.mt{width:100%;border-collapse:separate;border-spacing:0 3px;font-family:'Inter',sans-serif;font-size:9.5px}
.mt th{font-size:7.5px;letter-spacing:2px;text-transform:uppercase;color:#d4af37;padding:6px 5px;border-bottom:1px solid rgba(212,175,55,0.2);text-align:left}
.mt td{padding:5px;color:#b0b0c8}
.dg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.dc{background:rgba(15,15,35,0.7);border:1px solid rgba(212,175,55,0.1);border-radius:10px;padding:10px;text-align:center}
.ir{display:flex;gap:8px;margin-bottom:8px}
.ib{flex:1;background:rgba(15,15,35,0.5);border:1px solid rgba(212,175,55,0.1);border-radius:8px;padding:8px;text-align:center}
.ib .il{font-family:'Inter',sans-serif;font-size:7.5px;letter-spacing:2px;color:#707088;text-transform:uppercase;margin-bottom:3px}
.ib .iv{font-family:'Cinzel',serif;font-size:13px;color:#d4af37}
a{color:inherit;text-decoration:none}
.ti{display:flex;align-items:center;padding:5px 10px;margin-bottom:2px;background:rgba(15,15,35,0.4);border:1px solid rgba(255,255,255,0.04);border-radius:6px;text-decoration:none;color:inherit}
.tn{font-family:'Cinzel',serif;font-size:14px;font-weight:600;color:#d4af37;width:28px;text-align:right;margin-right:8px}
.tt{font-family:'Inter',sans-serif;font-size:9.5px;font-weight:500;letter-spacing:1.5px;text-transform:uppercase;color:#e0e0ef}
.td{font-size:9px;color:#707088;font-style:italic;margin-top:0}
.ts{width:3px;height:20px;border-radius:2px;margin-right:8px;flex-shrink:0}
.fg{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:6px}
.fi{background:rgba(15,15,35,0.4);border:1px solid rgba(212,175,55,0.08);border-radius:6px;padding:6px 8px}
.fn{font-family:'Cinzel',serif;font-size:10px;color:#d4af37}
.fd{font-size:9px;color:#8888a0;font-style:italic}
.gs{display:flex;gap:14px;margin-bottom:18px;align-items:flex-start}
.gi{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;border:1px solid rgba(212,175,55,0.2);background:rgba(212,175,55,0.05);font-family:'Cinzel',serif;color:#d4af37}
.nhr{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.star{position:absolute;width:2px;height:2px;background:rgba(212,175,55,0.3);border-radius:50%}
.sb{position:absolute;color:rgba(212,175,55,0.2);font-size:8px}
.licon{color:${SC.career.p};flex-shrink:0;margin-top:2px}
</style></head><body>

<!-- PAGE 1: COVER -->
<div class="page" id="cover"><div class="pbg"></div><div class="no"></div>${geo(0.05)}
  <div class="ctl"></div><div class="ctr"></div><div class="cbl"></div><div class="cbr"></div>
  <div class="star" style="top:15%;left:20%"></div><div class="star" style="top:25%;left:70%"></div>
  <div class="sb" style="top:12%;left:55%">&#x2726;</div><div class="sb" style="top:40%;left:10%">&#x2726;</div><div class="sb" style="top:30%;left:80%">&#x2726;</div>
  <div class="pc" style="justify-content:center;align-items:center;text-align:center">
    <div style="font-family:'Inter',sans-serif;font-size:11px;letter-spacing:6px;color:rgba(212,175,55,0.7);text-transform:uppercase;margin-bottom:60px">T H E &nbsp; O R A C L E</div>
    <div style="font-family:'Cinzel',serif;font-size:36px;font-weight:600;color:#e8e8f0;letter-spacing:2px;line-height:1.2;margin-bottom:5px">YOUR COMPLETE</div>
    <div style="font-family:'Cinzel',serif;font-size:36px;font-weight:700;color:#d4af37;letter-spacing:2px;line-height:1.2">NUMEROLOGY</div>
    <div style="font-family:'Cinzel',serif;font-size:36px;font-weight:700;color:#d4af37;letter-spacing:2px;line-height:1.2;margin-bottom:12px">BLUEPRINT</div>
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px"><div style="flex:1;height:1px;background:linear-gradient(90deg,transparent,#d4af37)"></div><div style="color:#d4af37;font-size:10px">&#x2666;</div><div style="flex:1;height:1px;background:linear-gradient(90deg,#d4af37,transparent)"></div></div>
    <div style="font-family:'Cormorant Garamond',serif;font-size:14px;color:#9090a8;font-style:italic;margin-bottom:30px">The hidden patterns in ${D.firstName}'s birthdate, decoded.</div>
    <div style="font-family:'Cinzel',serif;font-size:15px;color:rgba(212,175,55,0.85);letter-spacing:1px;margin-bottom:6px">Prepared for</div>
    <div style="font-family:'Cinzel',serif;font-size:26px;font-weight:600;color:#e8e8f0;letter-spacing:2px;margin-bottom:4px">${D.firstName}</div>
    <div style="font-family:'Cormorant Garamond',serif;font-size:13px;color:#707088;font-style:italic;margin-bottom:40px">Born ${D.birthDate}</div>
    <a href="https://mynumerologyblueprint.com/portal" style="display:inline-block;padding:12px 32px;border:2px solid #d4af37;color:#d4af37;font-family:'Cinzel',serif;font-size:12px;font-weight:600;letter-spacing:2px;text-transform:uppercase;text-decoration:none;border-radius:8px;background:transparent">EXPLORE YOUR INTERACTIVE PORTAL</a>
    <div style="font-size:9px;color:#707088;margin-top:6px;font-style:italic">Access your personalized online dashboard at mynumerologyblueprint.com/portal</div>
    <div style="position:absolute;bottom:45px;left:44px;right:44px;text-align:center">
      <div style="font-family:'Inter',sans-serif;font-size:8.5px;color:rgba(255,255,255,0.25);letter-spacing:1px">mynumerologyblueprint.com &nbsp;|&nbsp; Personalized for ${D.firstName} &nbsp;|&nbsp; Confidential</div>
    </div>
  </div>
</div>

<!-- PAGE 2: TOC -->
${pg('toc')}
  <div style="text-align:center;margin-bottom:8px">
    <div style="font-family:'Inter',sans-serif;font-size:10px;letter-spacing:5px;color:#d4af37;text-transform:uppercase">T H E &nbsp; O R A C L E</div>
    <div style="font-family:'Cinzel',serif;font-size:24px;font-weight:600;color:#e0e0ef;margin-top:4px">YOUR READING GUIDE</div>
    <div style="color:#d4af37;font-size:8px;margin:3px 0">&#x2666;</div>
    <div style="font-size:11.5px;color:#9090a8;font-style:italic">Everything The Oracle has revealed about ${D.firstName}'s numerological identity</div>
  </div>
  ${tocItems.map(i=>`<a href="#${i.id}" class="ti"><div class="ts" style="background:${i.c}"></div><div class="tn">${i.n}</div><div style="color:#d4af37;margin-right:8px;font-size:5px">&#x2022;</div><div><div class="tt">${i.t}</div><div class="td">${i.d}</div></div></a>`).join('')}
  <div style="text-align:center;margin-top:auto">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px;justify-content:center"><div style="flex:0 0 60px;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.3))"></div><div style="color:#d4af37;font-size:8px">&#x2666;</div><div style="flex:0 0 60px;height:1px;background:linear-gradient(90deg,rgba(212,175,55,0.3),transparent)"></div></div>
    <div style="font-size:11px;color:#707088;font-style:italic">"Some of it will confirm what you've always sensed. Some of it will surprise you. All of it is yours."</div>
  </div>
${epg()}

<!-- PAGE 3: HOW TO READ -->
${pg('how-to-read')}
  ${sh('How to Read This Blueprint',`A guide for ${D.firstName} to get the most from this reading`,SC.lifePath.p)}
  <p class="bt" style="font-size:12px">Welcome, ${D.firstName}. This isn't a horoscope or a personality quiz. This is a mathematical portrait derived from your birth date (${D.birthDate}) and your first name. Every number in this blueprint was calculated — not guessed.</p>
  <div class="gs"><div class="gi">1</div><div><div style="font-family:'Cinzel',serif;font-size:14.5px;color:#d4af37;margin-bottom:4px">Start With Your Life Path (Page 5)</div><div style="font-size:12.5px;color:#b0b0c8;line-height:1.6">This is your master number — the foundation everything else builds on. Read it first, sit with it, and notice what resonates. Your Life Path ${D.lifePath.value} is the lens through which all other numbers should be interpreted.</div></div></div>
  <div class="gs"><div class="gi">2</div><div><div style="font-family:'Cinzel',serif;font-size:14.5px;color:#d4af37;margin-bottom:4px">Then Read Your Soul Urge (Page 7)</div><div style="font-size:12.5px;color:#b0b0c8;line-height:1.6">Your Soul Urge ${D.soulUrge.value} reveals what drives you beneath the surface. Many people find this section the most emotionally accurate — it describes desires you may not openly share.</div></div></div>
  <div class="gs"><div class="gi">3</div><div><div style="font-family:'Cinzel',serif;font-size:14.5px;color:#d4af37;margin-bottom:4px">Explore Your Unique Combination (Page 10)</div><div style="font-size:12.5px;color:#b0b0c8;line-height:1.6">Individual numbers tell part of the story. The real magic is in how they interact. This section reveals your rare ${D.combo.archetype} archetype — something no single-number reading can show.</div></div></div>
  <div class="gs"><div class="gi">4</div><div><div style="font-family:'Cinzel',serif;font-size:14.5px;color:#d4af37;margin-bottom:4px">Use the Journal Prompts</div><div style="font-size:12.5px;color:#b0b0c8;line-height:1.6">Each core number section includes journal questions designed to help you internalize the insights. Don't rush through them — some will hit immediately, others will make sense weeks later.</div></div></div>
  <div class="gs"><div class="gi">5</div><div><div style="font-family:'Cinzel',serif;font-size:14.5px;color:#d4af37;margin-bottom:4px">Print the Quick Reference Card (Last Page)</div><div style="font-size:12.5px;color:#b0b0c8;line-height:1.6">The final page is designed to be printed and pinned up. It's a single-page cheat sheet of ${D.firstName}'s entire numerological identity — perfect for daily reference.</div></div></div>
  <div style="margin-top:auto">
    ${cc(`<div style="text-align:center"><div style="font-family:'Cinzel',serif;font-size:11px;color:#d4af37;letter-spacing:2px;margin-bottom:5px">COLOR GUIDE</div><div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap"><span class="tp" style="border-color:${SC.lifePath.p};color:${SC.lifePath.p}">Life Path</span><span class="tp" style="border-color:${SC.expression.p};color:${SC.expression.p}">Expression</span><span class="tp" style="border-color:${SC.soulUrge.p};color:${SC.soulUrge.p}">Soul Urge</span><span class="tp" style="border-color:${SC.birthday.p};color:${SC.birthday.p}">Birthday</span><span class="tp" style="border-color:${SC.personality.p};color:${SC.personality.p}">Personality</span><span class="tp" style="border-color:${SC.maturity.p};color:${SC.maturity.p}">Maturity</span></div><div style="font-size:10px;color:#8888a0;margin-top:5px;font-style:italic">Each section is color-coded so ${D.firstName} can visually navigate the blueprint</div></div>`,'background:linear-gradient(135deg,rgba(212,175,55,0.06),rgba(192,132,252,0.06))')}
  </div>
${epg()}

<!-- PAGE 4: CORE NUMBERS -->
${pg('core-numbers')}
  ${sh("YOUR CORE NUMBERS",`The 6 foundational vibrations encoded in ${D.firstName}'s birthdate and name`,SC.lifePath.p)}
  <p class="bt">${D.firstName} carries six core numerological numbers. Together, they form a complete picture of who ${D.firstName} is, what drives ${D.firstName}, and where ${D.firstName} is headed. Each number was calculated from ${D.firstName}'s birth date (${D.birthDate}) and first name (${D.firstName}).</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px 10px">
    ${[['lifePath','Life Path','Your primary vibration',`The master number of ${D.firstName}'s journey, revealing core purpose and the lessons ${D.firstName} is here to learn.`],['expression','Expression','Your natural talents',`Derived from ${D.firstName}'s name, this shows how ${D.firstName} expresses and interacts with the world.`],['soulUrge','Soul Urge','Your inner desires',`What ${D.firstName}'s heart truly wants beneath the surface. The quiet motivation behind the biggest decisions.`],['birthday','Birthday','Your special gift',`A unique talent or advantage ${D.firstName} carries that often goes unrecognized.`],['personality','Personality','How others see you',`The impression ${D.firstName} makes and the energy people feel when they first encounter ${D.firstName}.`],['maturity','Maturity','Who you\'re becoming',`The person emerging over time as ${D.firstName}'s Life Path and Expression numbers converge with age.`]].map(([k,label,sub,desc])=>`<div class="dc" style="border-top:3px solid ${SC[k].p};padding:12px;background:transparent">${nb(D[k].value,46,SC[k].p)}<div style="font-family:'Cinzel',serif;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#e0e0ef;margin-top:5px">${label}</div><div style="color:${SC[k].p};font-size:9.5px;font-style:italic">${sub}</div><div class="bt" style="font-size:10px;margin-top:4px;margin-bottom:0">${desc}</div></div>`).join('')}
  </div>
${epg()}

<!-- PAGE 5: LIFE PATH -->
${pg('life-path')}
  ${sh('LIFE PATH NUMBER',`${D.firstName}'s primary vibration and the blueprint of the entire journey`,SC.lifePath.p)}
  <div style="text-align:center;margin-bottom:8px">
    ${nb(D.lifePath.value,65,SC.lifePath.p)}
    <div style="font-family:'Cinzel',serif;font-size:20px;color:#e0e0ef;margin-top:5px">${D.lifePath.name}</div>
    <div style="color:${SC.lifePath.p};font-size:11px;font-style:italic">${D.lifePath.traits.join('  |  ')}</div>
  </div>
  ${cc(`<p class="bt" style="margin-bottom:0">${D.lifePath.description}</p>`)}
  ${co('Strengths',D.lifePath.strengths,'#d4af37')}
  ${co('Challenges',D.lifePath.challenges,'#f472b6')}
  ${co('Hidden Talent',D.lifePath.hiddenTalent,'#34d399')}
  ${co("The Professional Trap You're Vulnerable To",D.lifePath.professionalTrap,'#f87171')}
  ${jb(D.lifePath.journalPrompts,SC.lifePath.p)}
${epg()}

<!-- PAGE 6: FAMOUS + EXPRESSION -->
${pg('life-path-2')}
  <h2 style="color:${SC.lifePath.p}">Famous Life Path ${D.lifePath.value}s</h2>
  <div style="font-size:10.5px;color:#9090a8;font-style:italic;margin-bottom:6px">People who share ${D.firstName}'s primary vibration</div>
  <div class="fg">${D.lifePath.famousPeople.map(f=>`<div class="fi"><div class="fn">${f.name}</div><div class="fd">${f.desc}</div></div>`).join('')}</div>
  <div style="margin-top:20px">${sh('EXPRESSION NUMBER',`How ${D.firstName} presents to the world and ${D.firstName}'s natural talents`,SC.expression.p)}</div>
  <div class="nhr">${nb(D.expression.value,50,SC.expression.p)}<div><h2 style="color:#e0e0ef;font-size:16px;margin-bottom:0">${D.expression.name}</h2><div style="font-size:10.5px;font-style:italic;color:${SC.expression.p}">${D.expression.traits.join('  |  ')}</div></div></div>
  ${cc(`<p class="bt" style="margin-bottom:0">${D.expression.description}</p>`)}
  <div class="ir">
    <div class="ib"><div class="il">Element</div><div class="iv">${D.lifePath.element}</div></div>
    <div class="ib"><div class="il">Power Color</div><div class="iv">${D.lifePath.powerColors[0].name}</div></div>
    <div class="ib"><div class="il">Best Career Fit</div><div class="iv" style="font-size:11px">${D.lifePath.careers.slice(0,3).map(c=>c.title.split(' & ')[0].split(' ')[0]).join(', ')}</div></div>
  </div>
  ${jb(D.expression.journalPrompts,SC.expression.p)}
${epg()}

<!-- PAGE 7: SOUL URGE -->
${pg('soul-urge')}
  ${sh('SOUL URGE NUMBER',`The deepest desire ${D.firstName}'s heart carries beneath everything ${D.firstName} says and does`,SC.soulUrge.p)}
  <div class="nhr">${nb(D.soulUrge.value,50,SC.soulUrge.p)}<div><h2 style="color:#e0e0ef;font-size:16px;margin-bottom:0">${D.soulUrge.name}</h2><div style="font-size:10.5px;font-style:italic;color:${SC.soulUrge.p}">${D.soulUrge.traits.join('  |  ')}</div></div></div>
  ${cc(`<p class="bt" style="margin-bottom:0">${D.soulUrge.description}</p>`,`background:${SC.soulUrge.bg};border-color:${SC.soulUrge.b}`)}
  <div style="margin-top:32px">${co(`The Hidden Talent ${D.firstName} Likely Doesn't Recognize`,D.soulUrge.hiddenTalent,SC.soulUrge.p,SC.soulUrge.bg)}</div>
  ${jb(D.soulUrge.journalPrompts,SC.soulUrge.p)}
  <div style="margin-top:auto">
    <div style="text-align:center;border:1px solid rgba(244,114,182,0.15);border-radius:10px;padding:14px;background:transparent">
      <div style="font-family:'Inter',sans-serif;font-size:7.5px;letter-spacing:3px;text-transform:uppercase;color:rgba(244,114,182,0.6);margin-bottom:3px">Your Rarest Trait</div>
      <div style="font-family:'Cinzel',serif;font-size:34px;font-weight:700;color:#d4af37">${D.combo.rarityPercent}%</div>
      <div style="font-family:'Cinzel',serif;font-size:10.5px;color:#d4af37;margin-bottom:6px">of people share this exact combination</div>
      <p class="bt" style="font-size:10.5px;margin-bottom:0;text-align:left">${D.combo.rarityDescription}</p>
    </div>
  </div>
${epg()}

<!-- PAGE 8: BIRTHDAY + PERSONALITY -->
${pg('birthday')}
  ${sh('BIRTHDAY NUMBER',`${D.firstName}'s special gift and the unique advantage ${D.firstName} carries`,SC.birthday.p)}
  <div class="nhr">${nb(D.birthday.value,50,SC.birthday.p)}<div><h2 style="color:#e0e0ef;font-size:16px;margin-bottom:0">${D.birthday.name}</h2><div style="font-size:10.5px;font-style:italic;color:${SC.birthday.p}">${D.birthday.traits.join('  |  ')}</div></div></div>
  ${cc(`<p class="bt" style="margin-bottom:0">${D.birthday.description}</p>`,`background:${SC.birthday.bg};border-color:${SC.birthday.b}`)}
  ${jb(D.birthday.journalPrompts,SC.birthday.p)}
  <div style="margin-top:14px">${sh('PERSONALITY NUMBER',`How the world perceives ${D.firstName} before they know ${D.firstName}`,SC.personality.p)}</div>
  <div class="nhr">${nb(D.personality.value,50,SC.personality.p)}<div><h2 style="color:#e0e0ef;font-size:16px;margin-bottom:0">${D.personality.name}</h2><div style="font-size:10.5px;font-style:italic;color:${SC.personality.p}">${D.personality.traits.join('  |  ')}</div></div></div>
  ${cc(`<p class="bt" style="margin-bottom:0">${D.personality.description}</p>`,`background:${SC.personality.bg};border-color:${SC.personality.b}`)}
  ${jb(D.personality.journalPrompts,SC.personality.p)}
${epg()}

<!-- PAGE 9: MATURITY -->
${pg('maturity-page')}
  ${sh('MATURITY NUMBER',`The person ${D.firstName} is becoming as ${D.firstName}'s numbers converge`,SC.maturity.p)}
  <div class="nhr">${nb(D.maturity.value,50,SC.maturity.p)}<div><h2 style="color:#e0e0ef;font-size:16px;margin-bottom:0">${D.maturity.name}</h2><div style="font-size:10.5px;font-style:italic;color:${SC.maturity.p}">${D.maturity.traits.join('  |  ')}</div></div></div>
  ${cc(`<p class="bt" style="margin-bottom:0">${D.maturity.description}</p>`,`background:${SC.maturity.bg};border-color:${SC.maturity.b}`)}
  ${jb(D.maturity.journalPrompts,SC.maturity.p)}
  ${co('The Convergence Point',D.lpExpr.convergencePoint,SC.maturity.p,SC.maturity.bg)}
  ${cc(`<div style="text-align:center"><div style="font-family:'Cinzel',serif;font-size:11px;color:${SC.maturity.p};letter-spacing:2px;text-transform:uppercase;margin-bottom:4px">What This Means Practically</div><p class="bt" style="margin-bottom:0;font-size:11px">${D.lpExpr.practicalMeaning}</p></div>`,'background:linear-gradient(135deg,rgba(251,191,36,0.06),rgba(212,175,55,0.04))')}
${epg()}

<!-- PAGE 10: UNIQUE COMBINATION -->
${pg('unique-combo')}
  ${sh("YOUR UNIQUE COMBINATION",`How ${D.firstName}'s numbers interact to form a rare archetype`,'#e879f9')}
  <div style="text-align:center;margin-bottom:10px">
    <div style="font-family:'Cinzel',serif;font-size:22px;color:#e879f9;letter-spacing:1px">${D.combo.archetype}</div>
    <div style="font-size:10.5px;color:#9090a8;font-style:italic">Life Path ${D.lifePath.value} + Soul Urge ${D.soulUrge.value}</div>
  </div>
  ${cc(`<p class="bt" style="margin-bottom:0">${D.combo.description}</p>`,'background:rgba(232,121,249,0.04);border-color:rgba(232,121,249,0.2)')}
  <h2 style="color:#e879f9;margin-top:10px">How ${D.firstName}'s Numbers Interact</h2>
  ${[
    {pair:`${D.lifePath.value} Life Path + ${D.expression.value} Expression`, ins: D.lpExpr.interaction},
    {pair:`${D.birthday.value} Birthday + ${D.maturity.value} Maturity`, ins: D.bdayMat.interaction},
    {pair:`${D.soulUrge.value} Soul Urge + ${D.personality.value} Personality`, ins: D.suPers.interaction},
  ].map(i=>co(i.pair,i.ins,'#e879f9','rgba(232,121,249,0.04)')).join('')}
  ${cc(`<div style="text-align:center"><div style="font-family:'Cinzel',serif;font-size:10.5px;color:#e879f9;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">The Synthesis</div><p class="bt" style="margin-bottom:0;font-size:11.5px">${D.combo.synthesis}</p></div>`,'background:linear-gradient(135deg,rgba(232,121,249,0.06),rgba(212,175,55,0.06))')}
${epg()}

<!-- PAGE 11: RELATIONSHIP MATRIX -->
${pg('relationship')}
  ${sh('RELATIONSHIP MATRIX',`How ${D.firstName}'s energy aligns, clashes, and repeats across the closest bonds`,SC.relationship.p)}
  <p class="bt">${D.firstName}'s Life Path ${D.lifePath.value} creates specific energetic dynamics with every other number. Below is the compatibility matrix across three domains: romantic love, friendship, and family.</p>
  <div style="display:flex;gap:12px;margin-bottom:6px;justify-content:flex-end">
    <div style="display:flex;align-items:center;gap:4px"><div style="width:10px;height:10px;border-radius:2px;background:#34d399"></div><span style="font-family:'Inter',sans-serif;font-size:7.5px;color:#9090a8">Very High</span></div>
    <div style="display:flex;align-items:center;gap:4px"><div style="width:10px;height:10px;border-radius:2px;background:#a3e635"></div><span style="font-family:'Inter',sans-serif;font-size:7.5px;color:#9090a8">High</span></div>
    <div style="display:flex;align-items:center;gap:4px"><div style="width:10px;height:10px;border-radius:2px;background:#fbbf24"></div><span style="font-family:'Inter',sans-serif;font-size:7.5px;color:#9090a8">Medium</span></div>
    <div style="display:flex;align-items:center;gap:4px"><div style="width:10px;height:10px;border-radius:2px;background:#f87171"></div><span style="font-family:'Inter',sans-serif;font-size:7.5px;color:#9090a8">Low</span></div>
  </div>
  <table class="mt">
    <thead><tr><th>Life Path</th><th>Love</th><th>Friendship</th><th>Family</th><th>Dynamic</th></tr></thead>
    <tbody>${D.lifePath.relationshipMatrix.map(r=>`<tr><td style="text-align:center;font-family:'Cinzel',serif;font-size:12px;color:#e0e0ef">${r.lp}</td>${compatCell(r.love)}${compatCell(r.friendship)}${compatCell(r.family)}<td style="font-size:8.5px;font-style:italic">${r.dynamic}</td></tr>`).join('')}</tbody>
  </table>
  <div style="margin-top:14px"></div>
  ${co(`The Pattern That Repeats Across ${D.firstName}'s Bonds`,D.lifePath.relationshipPattern,SC.relationship.p,SC.relationship.bg)}
  ${co(`${D.firstName}'s Ideal Partner Profile`,D.lifePath.idealPartner,'#d4af37','rgba(212,175,55,0.05)')}
${epg()}

<!-- PAGE 12: CAREER & PURPOSE -->
${pg('career')}
  ${sh('CAREER & PURPOSE',`The path ${D.firstName}'s numbers say ${D.firstName} was designed for`,SC.career.p)}
  <p class="bt">${D.lifePath.careerIntro}</p>
  <h2 style="color:${SC.career.p}">Ideal Career Paths</h2>
  ${CARS.map(c=>cc(`<div style="display:flex;gap:10px;align-items:flex-start"><div class="licon">${c.icon}</div><div><div style="font-family:'Cinzel',serif;font-size:11px;color:${SC.career.p};margin-bottom:2px">${c.title}</div><div class="bt" style="font-size:10.5px;margin-bottom:0">${c.desc}</div></div></div>`,`background:${SC.career.bg};border-color:${SC.career.b}`)).join('')}
  <h2 style="color:#f87171;margin-top:6px">Paths to Avoid</h2>
  ${co('',D.lifePath.pathsToAvoid,'#f87171','rgba(248,113,113,0.05)')}
  ${co('Your Purpose Statement',D.combo.purposeStatement,'#d4af37','rgba(212,175,55,0.05)')}
${epg()}

<!-- PAGE 13: LUCKY NUMBERS, COLORS & ELEMENTS -->
${pg('lucky')}
  ${sh('LUCKY NUMBERS, COLORS & ELEMENTS',`${D.firstName}'s personal power symbols mapped to real-life situations`,SC.lucky.p)}
  <p class="bt" style="font-size:11px">These aren't party tricks. ${D.firstName}'s power numbers and colors are energetic frequencies that align with the core vibration. When applied intentionally, they create subtle but real shifts in timing and outcomes.</p>
  <h2 style="color:${SC.lucky.p}">Your Power Numbers</h2>
  <div style="display:flex;gap:10px;justify-content:center;margin-bottom:6px">${D.lifePath.powerNumbers.map(n=>nb(n,46,SC.lucky.p)).join('')}</div>
  <p class="bt" style="font-size:10px">Use these numbers when choosing dates for important meetings, selecting seats, making purchases, or setting goals.</p>
  <h2 style="color:${SC.lucky.p}">Your Power Colors</h2>
  ${D.lifePath.powerColors.map(c=>cc(`<div style="display:flex;gap:10px;align-items:center"><div style="width:30px;height:30px;border-radius:6px;background:${c.hex};flex-shrink:0"></div><div><div style="font-family:'Cinzel',serif;font-size:11px;color:#e0e0ef">${c.name}</div><div class="bt" style="font-size:10px;margin-bottom:0">${c.desc}</div></div></div>`,'padding:8px 14px')).join('')}
  <h2 style="color:${SC.lucky.p};margin-top:4px">Your Ruling Element</h2>
  ${cc(`<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><span style="font-family:'Cinzel',serif;font-size:20px;color:#e0e0ef">${D.lifePath.element.toUpperCase()}</span><span style="font-size:10px;color:${SC.lucky.p};font-style:italic">${D.lifePath.elementDescription.split('.')[0].split(' reflects ')[0]}</span></div><p class="bt" style="margin-bottom:0;font-size:10.5px">${D.lifePath.elementDescription}</p>`,`background:${SC.lucky.bg};border-color:${SC.lucky.b}`)}
${epg()}

<!-- PAGE 14: YEAR AHEAD -->
${pg('year-ahead')}
  ${sh('YEAR AHEAD FORECAST',`${D.firstName}'s Personal Year Cycle for ${new Date().getFullYear()}`,SC.yearAhead.p)}
  <div style="text-align:center;margin-bottom:10px">
    ${nb(D.personalYear.value,60,SC.yearAhead.p)}
    <div style="font-family:'Cinzel',serif;font-size:18px;color:#e0e0ef;margin-top:5px">Personal Year ${D.personalYear.value}</div>
    <div style="color:${SC.yearAhead.p};font-size:11px;font-style:italic">${D.personalYear.name}</div>
  </div>
  ${cc(`<p class="bt" style="margin-bottom:0">${D.personalYear.description}</p>`,`background:${SC.yearAhead.bg};border-color:${SC.yearAhead.b}`)}
  <h2 style="color:${SC.yearAhead.p};margin-top:8px">Quarterly Breakdown</h2>
  ${D.personalYear.quarters.map(q=>`<div class="co" style="border-color:${SC.yearAhead.p};background:${SC.yearAhead.bg}"><div style="display:flex;justify-content:space-between"><div class="cot" style="color:${SC.yearAhead.p}">${q.label}</div><div style="color:#f87171;font-size:9.5px;font-weight:500">${q.theme}</div></div><div class="cox">${q.description}</div></div>`).join('')}
${epg()}

<!-- PAGE 15: DASHBOARD -->
${pg('dashboard')}
  ${sh(`${D.firstName.toUpperCase()}'S NUMEROLOGY DASHBOARD`,'All 6 core numbers at a glance — your complete numerological identity',SC.lifePath.p)}
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px">
    ${[['lifePath','Life Path'],['expression','Expression'],['soulUrge','Soul Urge'],['birthday','Birthday'],['personality','Personality'],['maturity','Maturity']].map(([k,l])=>`<div class="dc" style="border-top:3px solid ${SC[k].p};padding:10px">
      <div style="font-family:'Cinzel',serif;font-size:28px;font-weight:700;color:${SC[k].p}">${D[k].value}</div>
      <div style="font-family:'Cinzel',serif;font-size:8.5px;letter-spacing:2px;text-transform:uppercase;color:#e0e0ef">${l}</div>
      <div style="font-size:10px;font-style:italic;color:#9090a8">${D[k].name}</div>
      <div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:2px;justify-content:center">${D[k].traits.map(t=>`<span style="font-size:7px;color:${SC[k].p};background:${SC[k].bg};padding:2px 5px;border-radius:10px;border:1px solid ${SC[k].b}">${t}</span>`).join('')}</div>
    </div>`).join('')}
  </div>
  <div style="text-align:center;margin-top:10px">
    <div style="display:flex;align-items:center;gap:10px;justify-content:center;margin-bottom:6px"><div style="flex:0 0 50px;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.3))"></div><div style="color:#d4af37;font-size:8px">&#x2666;</div><div style="flex:0 0 50px;height:1px;background:linear-gradient(90deg,rgba(212,175,55,0.3),transparent)"></div></div>
    <div style="font-family:'Cinzel',serif;font-size:12px;color:#e879f9;letter-spacing:1px">${D.combo.archetype}</div>
    <div style="font-size:10px;color:#9090a8;font-style:italic">Life Path ${D.lifePath.value} + Soul Urge ${D.soulUrge.value} &bull; Element: ${D.lifePath.element} &bull; Personal Year: ${D.personalYear.value}</div>
  </div>
  <div class="ir" style="margin-top:10px">
    <div class="ib"><div class="il">Element</div><div class="iv">${D.lifePath.element}</div></div>
    <div class="ib"><div class="il">Power Colors</div><div class="iv" style="font-size:10px">${D.lifePath.powerColors.map(c=>c.name).join(', ')}</div></div>
    <div class="ib"><div class="il">Personal Year</div><div class="iv">${D.personalYear.value}</div></div>
    <div class="ib"><div class="il">Rarest Trait</div><div class="iv" style="font-size:11px">Top ${D.combo.rarityPercent}%</div></div>
  </div>
${epg()}

<!-- PAGE 16: QUICK REFERENCE CARD -->
${pg('quick-ref')}
  <div style="text-align:center;margin-bottom:6px">
    <div style="font-family:'Inter',sans-serif;font-size:10px;letter-spacing:5px;color:rgba(212,175,55,0.7);text-transform:uppercase">T H E &nbsp; O R A C L E</div>
    <div style="font-family:'Cinzel',serif;font-size:22px;font-weight:600;color:#e8e8f0;margin-top:4px">${D.firstName.toUpperCase()}'S QUICK REFERENCE CARD</div>
    <div style="color:#d4af37;font-size:8px;margin:3px 0">&#x2666;</div>
    <div style="font-size:11px;color:#9090a8;font-style:italic">Print this page and pin it up — your complete numerological identity at a glance</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
    <div class="cc" style="background:linear-gradient(135deg,rgba(212,175,55,0.08),rgba(212,175,55,0.02));border-color:rgba(212,175,55,0.2);grid-column:span 2">
      <div style="font-family:'Cinzel',serif;font-size:10px;color:#d4af37;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">Key Insights</div>
      <div style="font-size:12px;color:#c0c0d8;line-height:1.5">${D.firstName} is a <span style="color:#e879f9;font-weight:500">${D.combo.archetype}</span> — one of the rarest archetypes in numerology (top ${D.combo.rarityPercent}%). ${D.combo.synthesis.replace(/<\/?em>/g, '')} Element: <span style="color:${SC.lucky.p}">${D.lifePath.element}</span> &bull; Personal Year: <span style="color:${SC.yearAhead.p}">${D.personalYear.value}</span></div>
    </div>
    <div class="cc" style="background:rgba(52,211,153,0.06);border-color:rgba(52,211,153,0.2)">
      <div style="font-family:'Cinzel',serif;font-size:10px;color:#34d399;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">Core Strengths</div>
      <div style="font-size:11.5px;color:#c0c0d8;line-height:1.6">${D.lifePath.strengths}</div>
    </div>
    <div class="cc" style="background:rgba(248,113,113,0.06);border-color:rgba(248,113,113,0.2)">
      <div style="font-family:'Cinzel',serif;font-size:10px;color:#f87171;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">Watch For</div>
      <div style="font-size:11.5px;color:#c0c0d8;line-height:1.6">${D.lifePath.challenges}</div>
    </div>
    <div class="cc" style="background:rgba(167,139,250,0.06);border-color:rgba(167,139,250,0.2)">
      <div style="font-family:'Cinzel',serif;font-size:10px;color:#a78bfa;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">Best Careers</div>
      <div style="font-size:11.5px;color:#c0c0d8;line-height:1.6">${D.lifePath.careers.map(c=>c.title).join(' &bull; ')}</div>
    </div>
    <div class="cc" style="background:rgba(232,121,249,0.06);border-color:rgba(232,121,249,0.2)">
      <div style="font-family:'Cinzel',serif;font-size:10px;color:#e879f9;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">Life Purpose</div>
      <div style="font-size:11.5px;color:#c0c0d8;line-height:1.6">${D.combo.purposeStatement}</div>
    </div>
  </div>
  <div style="display:flex;gap:8px;margin-top:8px">
    ${D.lifePath.powerColors.map(c=>`<div style="display:flex;align-items:center;gap:6px;flex:1;background:rgba(15,15,35,0.4);border:1px solid rgba(212,175,55,0.08);border-radius:6px;padding:6px 8px"><div style="width:18px;height:18px;border-radius:4px;background:${c.hex};flex-shrink:0"></div><div><div style="font-family:'Cinzel',serif;font-size:9px;color:#e0e0ef">${c.name}</div><div style="font-size:7.5px;color:#8888a0">Power Color</div></div></div>`).join('')}
  </div>
  <div style="display:flex;gap:8px;margin-top:8px">
    <div style="flex:1;background:rgba(15,15,35,0.4);border:1px solid rgba(212,175,55,0.08);border-radius:6px;padding:6px 8px;text-align:center"><div style="font-family:'Inter',sans-serif;font-size:7px;letter-spacing:2px;color:#707088;text-transform:uppercase;margin-bottom:2px">Power Numbers</div><div style="font-family:'Cinzel',serif;font-size:12px;color:#d4af37">${D.lifePath.powerNumbers.join(' &bull; ')}</div></div>
    <div style="flex:1;background:rgba(15,15,35,0.4);border:1px solid rgba(212,175,55,0.08);border-radius:6px;padding:6px 8px;text-align:center"><div style="font-family:'Inter',sans-serif;font-size:7px;letter-spacing:2px;color:#707088;text-transform:uppercase;margin-bottom:2px">Best Compatibility</div><div style="font-family:'Cinzel',serif;font-size:12px;color:#d4af37">${D.lifePath.bestCompatibility}</div></div>
  </div>
  <div style="text-align:center;margin-top:12px">
    <a href="https://mynumerologyblueprint.com/portal" style="display:inline-block;padding:12px 32px;border:2px solid #d4af37;color:#d4af37;font-family:'Cinzel',serif;font-size:12px;font-weight:600;letter-spacing:2px;text-transform:uppercase;text-decoration:none;border-radius:8px;background:transparent">EXPLORE YOUR INTERACTIVE PORTAL</a>
    <div style="font-size:9px;color:#707088;margin-top:6px;font-style:italic">Access your personalized online dashboard at mynumerologyblueprint.com/portal</div>
  </div>
  <div style="text-align:center;margin-top:auto">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:5px;justify-content:center"><div style="flex:0 0 60px;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.3))"></div><div style="color:#d4af37;font-size:8px">&#x2666;</div><div style="flex:0 0 60px;height:1px;background:linear-gradient(90deg,rgba(212,175,55,0.3),transparent)"></div></div>
    <div style="font-size:10px;color:#707088;font-style:italic">"The numbers don't define you. They illuminate you."</div>
  </div>
${epg()}

</body></html>`;

// ── Generate PDF via Browserless ──────────────────────────────
(async () => {
  const response = await fetch('https://production-sfo.browserless.io/pdf?token=2U3GvztCSJzUn3nbe5bd3379fd9177e82c2dd8b7dde74e0f7', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' },
    body: JSON.stringify({
      html,
      options: {
        width: '612px',
        height: '792px',
        printBackground: true,
        displayHeaderFooter: false,
        margin: { top: 0, bottom: 0, left: 0, right: 0 },
      },
      gotoOptions: { waitUntil: 'networkidle0', timeout: 60000 },
    }),
  });

  if (!response.ok) {
    throw new Error(`Browserless API error: ${response.status} ${await response.text()}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(path.join(__dirname, 'The_Oracle_Numerology_Blueprint_Enhanced.pdf'), buffer);
  console.log('PDF generated successfully!');
})();
