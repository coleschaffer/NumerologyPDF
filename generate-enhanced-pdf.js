const puppeteer = require('puppeteer');
const path = require('path');

const P = { fullName:'Sarah Mitchell', firstName:'Sarah', birthDate:'August 22, 1993',
  numbers: {
    lifePath:{value:7,name:'The Seeker',traits:['Analytical','Introspective','Truth-Driven']},
    expression:{value:3,name:'The Communicator',traits:['Creative','Expressive','Magnetic']},
    soulUrge:{value:9,name:'The Humanitarian',traits:['Compassionate','Idealistic','Generous']},
    birthday:{value:22,name:'The Master Builder',traits:['Master Number','Visionary','Architect of Reality']},
    personality:{value:5,name:'The Free Spirit',traits:['Adventurous','Magnetic','Unpredictable']},
    maturity:{value:1,name:'The Pioneer',traits:['Independent','Original','Self-Directed']},
  },
  personalYear:{value:4,name:'The Year of Foundation & Structure'},
  element:'Water', powerNumbers:[7,16,25,34,43],
  powerColors:[
    {name:'Violet',desc:'Spiritual insight and deep thinking. Wear during important decisions.',hex:'#8B5CF6'},
    {name:'Silver',desc:'Clarity and intuition. Ideal for workspaces and reflection time.',hex:'#C0C0C0'},
    {name:'Sea Green',desc:'Healing and balance. Use in environments where you recharge.',hex:'#2DD4BF'},
  ],
};
const SC={lifePath:{p:'#d4af37',bg:'rgba(212,175,55,0.06)',b:'rgba(212,175,55,0.3)'},expression:{p:'#c084fc',bg:'rgba(192,132,252,0.06)',b:'rgba(192,132,252,0.3)'},soulUrge:{p:'#f472b6',bg:'rgba(244,114,182,0.06)',b:'rgba(244,114,182,0.3)'},birthday:{p:'#60a5fa',bg:'rgba(96,165,250,0.06)',b:'rgba(96,165,250,0.3)'},personality:{p:'#34d399',bg:'rgba(52,211,153,0.06)',b:'rgba(52,211,153,0.3)'},maturity:{p:'#fbbf24',bg:'rgba(251,191,36,0.06)',b:'rgba(251,191,36,0.3)'},relationship:{p:'#fb923c',bg:'rgba(251,146,60,0.06)',b:'rgba(251,146,60,0.3)'},career:{p:'#a78bfa',bg:'rgba(167,139,250,0.06)',b:'rgba(167,139,250,0.3)'},lucky:{p:'#2dd4bf',bg:'rgba(45,212,191,0.06)',b:'rgba(45,212,191,0.3)'},yearAhead:{p:'#e879f9',bg:'rgba(232,121,249,0.06)',b:'rgba(232,121,249,0.3)'}};
const FLP7=[{n:'Nikola Tesla',d:'Visionary inventor who preferred solitude over society'},{n:'Princess Diana',d:'Intuitive empath who saw beneath appearances'},{n:'Leonardo DiCaprio',d:'Deeply private despite public fame'},{n:'Julia Roberts',d:'Quiet intensity beneath a magnetic surface'},{n:'Stephen Hawking',d:'Relentless seeker of universal truth'},{n:'Eric Clapton',d:'Channeled inner depth into transcendent art'}];
const JP={lifePath:['When do you feel most aligned with your purpose — in solitude or in connection?','What truth have you been avoiding that your inner seeker keeps returning to?','Describe a moment when your analytical mind solved something your emotions couldn\'t.'],expression:['What creative project have you abandoned that still calls to you?','How do you express yourself most authentically — writing, speaking, or creating?','When was the last time your words genuinely changed someone\'s perspective?'],soulUrge:['What cause or mission makes you forget about your own needs entirely?','Where in your life are you giving too much and receiving too little?','If you could heal one thing in the world, what would it be — and why that?'],birthday:['What grand vision do you hold that others say is "too ambitious"?','How do you balance your visionary thinking with the patience required to build?','What legacy do you want to leave — and what are you doing about it today?'],personality:['Do people see the real you, or a version you perform? What\'s the gap?','When has your restless energy led to a breakthrough — and when to burnout?','What would "true freedom" look like in your daily life?'],maturity:['What version of yourself are you growing into that excites you most?','Where do you already see signs of the leader you\'re becoming?','What would you do differently if you fully trusted your own path?']};
const COMBO={arch:'The Seeker-Healer',desc:`Your 7 Life Path combined with your 9 Soul Urge creates one of numerology's rarest and most powerful archetypes: The Seeker-Healer. Where most 7s retreat into pure intellectual pursuit, your 9 Soul Urge pulls you back toward humanity. You don't seek truth for its own sake — you seek it so you can share it in ways that transform others. This creates a unique tension: you need solitude to think, but you need purpose to feel alive.`,ints:[{pair:'7 Life Path + 3 Expression',ins:'Your deep inner world (7) gets expressed through creative communication (3). You can make complex, esoteric ideas accessible and even entertaining. This is the signature of a gifted writer, teacher, or thought leader.'},{pair:'22 Birthday + 1 Maturity',ins:'Your Master Builder birthday (22) combined with a Pioneer maturity (1) means you\'re destined to create something entirely original and lasting. By your 40s, you\'ll feel an unstoppable urge to build your own institution, system, or body of work.'},{pair:'9 Soul Urge + 5 Personality',ins:'Internally you crave meaningful impact (9), but externally you project freedom and adventure (5). People are drawn to your energy before they discover your depth — your magnetism opens doors that your wisdom keeps open.'}],rPct:4,rDesc:`Only 4% of people share Sarah's exact Life Path 7 + Soul Urge 9 combination. This makes Sarah part of an exceptionally rare group of "truth-seekers with a humanitarian heart." Where most analytical minds stay detached, Sarah's compass always points back to service.`};
const RM=[{lp:1,l:'High',f:'Medium',fm:'Medium',d:'Pioneer + Seeker: mutual respect for independence'},{lp:2,l:'Very High',f:'High',fm:'High',d:'Deep emotional + intellectual bond; rare harmony'},{lp:3,l:'Medium',f:'Very High',fm:'Medium',d:'Creative spark meets depth; fun but surface tension'},{lp:4,l:'Low',f:'Medium',fm:'High',d:'Structure vs. freedom; family bonds bridge the gap'},{lp:5,l:'High',f:'Very High',fm:'Medium',d:'Adventure meets mystery; electric but unstable'},{lp:6,l:'Medium',f:'Medium',fm:'Very High',d:'Nurturing vs. solitary; strong family foundation'},{lp:7,l:'Very High',f:'Very High',fm:'Medium',d:'Mirror energy; deep understanding or total clash'},{lp:8,l:'Medium',f:'Low',fm:'Medium',d:'Power vs. knowledge; respect but different values'},{lp:9,l:'High',f:'High',fm:'High',d:'Shared depth and purpose; strong spiritual connection'}];

// Lucide-style SVG icons (simplified)
const ICONS={
  search:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  cpu:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
  penLine:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  heart:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
};
const CARS=[{icon:ICONS.search,title:'Research & Analysis',desc:'Data science, market research, investigative journalism, scientific research. Any role where depth of understanding is rewarded over speed of output.'},{icon:ICONS.cpu,title:'Technology & Engineering',desc:'Software architecture, systems design, cybersecurity. Roles that require solving puzzles and building complex systems.'},{icon:ICONS.penLine,title:'Writing & Academia',desc:'Technical writing, philosophy, psychology, editorial work. Fields where solitary deep work produces the best outcomes.'},{icon:ICONS.heart,title:'Healing & Counseling',desc:`Psychology, therapy, holistic health. Sarah's Soul Urge 9 combined with Life Path 7 creates a natural healer.`}];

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

const tocItems=[
  {n:'00',t:'How to Read This Blueprint',d:'Your guide to getting the most from this reading',c:'#d4af37',id:'how-to-read'},
  {n:'01',t:'Your Core Numbers',d:`The 6 foundational numbers that define Sarah's identity`,c:'#d4af37',id:'core-numbers'},
  {n:'02',t:'Life Path Number',d:`Sarah's primary vibration and the blueprint of her journey`,c:SC.lifePath.p,id:'life-path'},
  {n:'03',t:'Expression Number',d:'How Sarah presents herself and her natural talents',c:SC.expression.p,id:'expression'},
  {n:'04',t:'Soul Urge Number',d:`Sarah's deepest desires and hidden motivations`,c:SC.soulUrge.p,id:'soul-urge'},
  {n:'05',t:'Birthday & Personality',d:`Sarah's special gift + how the world perceives her`,c:SC.birthday.p,id:'birthday'},
  {n:'06',t:'Maturity Number',d:'The person Sarah is becoming',c:SC.maturity.p,id:'maturity-page'},
  {n:'07',t:'Your Unique Combination',d:`How Sarah's numbers interact to form a rare archetype`,c:'#e879f9',id:'unique-combo'},
  {n:'08',t:'Relationship Matrix',d:'Compatibility across love, family, and friendship',c:SC.relationship.p,id:'relationship'},
  {n:'09',t:'Career & Purpose',d:'The path Sarah was designed for',c:SC.career.p,id:'career'},
  {n:'10',t:'Lucky Numbers & Colors',d:`Sarah's personal power symbols and timing`,c:SC.lucky.p,id:'lucky'},
  {n:'11',t:'Year Ahead Forecast',d:'Personal year cycle and what it means',c:SC.yearAhead.p,id:'year-ahead'},
  {n:'12',t:'Numerology Dashboard',d:'All 6 core numbers at a glance',c:'#d4af37',id:'dashboard'},
  {n:'13',t:'Quick Reference Card',d:'Print-friendly summary to pin up',c:'#d4af37',id:'quick-ref'},
];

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
    <div style="font-family:'Cormorant Garamond',serif;font-size:14px;color:#9090a8;font-style:italic;margin-bottom:30px">The hidden patterns in Sarah's birthdate, decoded.</div>
    <div style="font-family:'Cinzel',serif;font-size:15px;color:rgba(212,175,55,0.85);letter-spacing:1px;margin-bottom:6px">Prepared for</div>
    <div style="font-family:'Cinzel',serif;font-size:26px;font-weight:600;color:#e8e8f0;letter-spacing:2px;margin-bottom:4px">${P.firstName}</div>
    <div style="font-family:'Cormorant Garamond',serif;font-size:13px;color:#707088;font-style:italic">Born ${P.birthDate}</div>
    <div style="position:absolute;bottom:45px;left:44px;right:44px;text-align:center">
      <div style="font-family:'Inter',sans-serif;font-size:8.5px;color:rgba(255,255,255,0.25);letter-spacing:1px">mynumerologyblueprint.com &nbsp;|&nbsp; Personalized for Sarah &nbsp;|&nbsp; Confidential</div>
    </div>
  </div>
</div>

<!-- PAGE 2: TOC -->
${pg('toc')}
  <div style="text-align:center;margin-bottom:8px">
    <div style="font-family:'Inter',sans-serif;font-size:10px;letter-spacing:5px;color:#d4af37;text-transform:uppercase">T H E &nbsp; O R A C L E</div>
    <div style="font-family:'Cinzel',serif;font-size:24px;font-weight:600;color:#e0e0ef;margin-top:4px">YOUR READING GUIDE</div>
    <div style="color:#d4af37;font-size:8px;margin:3px 0">&#x2666;</div>
    <div style="font-size:11.5px;color:#9090a8;font-style:italic">Everything The Oracle has revealed about Sarah's numerological identity</div>
  </div>
  ${tocItems.map(i=>`<a href="#${i.id}" class="ti"><div class="ts" style="background:${i.c}"></div><div class="tn">${i.n}</div><div style="color:#d4af37;margin-right:8px;font-size:5px">&#x2022;</div><div><div class="tt">${i.t}</div><div class="td">${i.d}</div></div></a>`).join('')}
  <div style="text-align:center;margin-top:auto">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px;justify-content:center"><div style="flex:0 0 60px;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.3))"></div><div style="color:#d4af37;font-size:8px">&#x2666;</div><div style="flex:0 0 60px;height:1px;background:linear-gradient(90deg,rgba(212,175,55,0.3),transparent)"></div></div>
    <div style="font-size:11px;color:#707088;font-style:italic">"Some of it will confirm what you've always sensed. Some of it will surprise you. All of it is yours."</div>
  </div>
${epg()}

<!-- PAGE 3: HOW TO READ -->
${pg('how-to-read')}
  ${sh('How to Read This Blueprint','A guide for Sarah to get the most from this reading',SC.lifePath.p)}
  <p class="bt" style="font-size:12px">Welcome, Sarah. This isn't a horoscope or a personality quiz. This is a mathematical portrait derived from your birth date (${P.birthDate}) and your first name. Every number in this blueprint was calculated — not guessed.</p>
  <div class="gs"><div class="gi">1</div><div><div style="font-family:'Cinzel',serif;font-size:14.5px;color:#d4af37;margin-bottom:4px">Start With Your Life Path (Page 5)</div><div style="font-size:12.5px;color:#b0b0c8;line-height:1.6">This is your master number — the foundation everything else builds on. Read it first, sit with it, and notice what resonates. Your Life Path 7 is the lens through which all other numbers should be interpreted.</div></div></div>
  <div class="gs"><div class="gi">2</div><div><div style="font-family:'Cinzel',serif;font-size:14.5px;color:#d4af37;margin-bottom:4px">Then Read Your Soul Urge (Page 7)</div><div style="font-size:12.5px;color:#b0b0c8;line-height:1.6">Your Soul Urge 9 reveals what drives you beneath the surface. Many people find this section the most emotionally accurate — it describes desires you may not openly share.</div></div></div>
  <div class="gs"><div class="gi">3</div><div><div style="font-family:'Cinzel',serif;font-size:14.5px;color:#d4af37;margin-bottom:4px">Explore Your Unique Combination (Page 10)</div><div style="font-size:12.5px;color:#b0b0c8;line-height:1.6">Individual numbers tell part of the story. The real magic is in how they interact. This section reveals your rare Seeker-Healer archetype — something no single-number reading can show.</div></div></div>
  <div class="gs"><div class="gi">4</div><div><div style="font-family:'Cinzel',serif;font-size:14.5px;color:#d4af37;margin-bottom:4px">Use the Journal Prompts</div><div style="font-size:12.5px;color:#b0b0c8;line-height:1.6">Each core number section includes journal questions designed to help you internalize the insights. Don't rush through them — some will hit immediately, others will make sense weeks later.</div></div></div>
  <div class="gs"><div class="gi">5</div><div><div style="font-family:'Cinzel',serif;font-size:14.5px;color:#d4af37;margin-bottom:4px">Print the Quick Reference Card (Last Page)</div><div style="font-size:12.5px;color:#b0b0c8;line-height:1.6">The final page is designed to be printed and pinned up. It's a single-page cheat sheet of Sarah's entire numerological identity — perfect for daily reference.</div></div></div>
  <div style="margin-top:auto">
    ${cc(`<div style="text-align:center"><div style="font-family:'Cinzel',serif;font-size:11px;color:#d4af37;letter-spacing:2px;margin-bottom:5px">COLOR GUIDE</div><div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap"><span class="tp" style="border-color:${SC.lifePath.p};color:${SC.lifePath.p}">Life Path</span><span class="tp" style="border-color:${SC.expression.p};color:${SC.expression.p}">Expression</span><span class="tp" style="border-color:${SC.soulUrge.p};color:${SC.soulUrge.p}">Soul Urge</span><span class="tp" style="border-color:${SC.birthday.p};color:${SC.birthday.p}">Birthday</span><span class="tp" style="border-color:${SC.personality.p};color:${SC.personality.p}">Personality</span><span class="tp" style="border-color:${SC.maturity.p};color:${SC.maturity.p}">Maturity</span></div><div style="font-size:10px;color:#8888a0;margin-top:5px;font-style:italic">Each section is color-coded so Sarah can visually navigate the blueprint</div></div>`,'background:linear-gradient(135deg,rgba(212,175,55,0.06),rgba(192,132,252,0.06))')}
  </div>
${epg()}

<!-- PAGE 4: CORE NUMBERS -->
${pg('core-numbers')}
  ${sh("YOUR CORE NUMBERS","The 6 foundational vibrations encoded in Sarah's birthdate and name",SC.lifePath.p)}
  <p class="bt">Sarah carries six core numerological numbers. Together, they form a complete picture of who she is, what drives her, and where she's headed. Each number was calculated from her birth date (${P.birthDate}) and first name (Sarah).</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px 10px">
    ${[['lifePath','Life Path','Your primary vibration','The master number of Sarah\'s journey, revealing core purpose and the lessons she\'s here to learn.'],['expression','Expression','Your natural talents','Derived from Sarah\'s name, this shows how she expresses herself and interacts with the world.'],['soulUrge','Soul Urge','Your inner desires','What Sarah\'s heart truly wants beneath the surface. The quiet motivation behind her biggest decisions.'],['birthday','Birthday','Your special gift','A unique talent or advantage Sarah carries that often goes unrecognized, even by herself.'],['personality','Personality','How others see you','The impression Sarah makes and the energy people feel when they first encounter her.'],['maturity','Maturity','Who you\'re becoming','The person emerging over time as Sarah\'s Life Path and Expression numbers converge with age.']].map(([k,label,sub,desc])=>`<div class="dc" style="border-top:3px solid ${SC[k].p};padding:12px;background:transparent">${nb(P.numbers[k].value,46,SC[k].p)}<div style="font-family:'Cinzel',serif;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#e0e0ef;margin-top:5px">${label}</div><div style="color:${SC[k].p};font-size:9.5px;font-style:italic">${sub}</div><div class="bt" style="font-size:10px;margin-top:4px;margin-bottom:0">${desc}</div></div>`).join('')}
  </div>
${epg()}

<!-- PAGE 5: LIFE PATH -->
${pg('life-path')}
  ${sh('LIFE PATH NUMBER',"Sarah's primary vibration and the blueprint of her entire journey",SC.lifePath.p)}
  <div style="text-align:center;margin-bottom:8px">
    ${nb(7,65,SC.lifePath.p)}
    <div style="font-family:'Cinzel',serif;font-size:20px;color:#e0e0ef;margin-top:5px">${P.numbers.lifePath.name}</div>
    <div style="color:${SC.lifePath.p};font-size:11px;font-style:italic">${P.numbers.lifePath.traits.join('  |  ')}</div>
  </div>
  ${cc(`<p class="bt" style="margin-bottom:0">Life Path 7 is one of the rarest and most misunderstood vibrations. Sarah is wired for depth, not breadth. While others skim the surface, she's compelled to understand the mechanics beneath everything: relationships, systems, ideas, and herself. This is not a social path; it's a contemplative one. Sarah's greatest breakthroughs come in solitude, and her most important relationship is the one she has with her own mind.</p>`)}
  ${co('Strengths','Deep intuition, analytical precision, independent thinking, spiritual awareness, research mastery','#d4af37')}
  ${co('Challenges','Emotional isolation, overthinking, trust issues, perfectionism, difficulty asking for help','#f472b6')}
  ${co('Hidden Talent',"The ability to see patterns others miss entirely. Sarah's subconscious processes information in ways that feel like intuition but are actually hyper-fast analysis.",'#34d399')}
  ${co("The Professional Trap You're Vulnerable To","Accepting roles that value her output but not her process. Sarah needs space to think deeply; environments that demand constant social performance will drain her faster than any workload.",'#f87171')}
  ${jb(JP.lifePath,SC.lifePath.p)}
${epg()}

<!-- PAGE 6: FAMOUS + EXPRESSION -->
${pg('life-path-2')}
  <h2 style="color:${SC.lifePath.p}">Famous Life Path 7s</h2>
  <div style="font-size:10.5px;color:#9090a8;font-style:italic;margin-bottom:6px">People who share Sarah's primary vibration</div>
  <div class="fg">${FLP7.map(f=>`<div class="fi"><div class="fn">${f.n}</div><div class="fd">${f.d}</div></div>`).join('')}</div>
  <div style="margin-top:20px">${sh('EXPRESSION NUMBER','How Sarah presents herself to the world and her natural talents',SC.expression.p)}</div>
  <div class="nhr">${nb(3,50,SC.expression.p)}<div><h2 style="color:#e0e0ef;font-size:16px;margin-bottom:0">${P.numbers.expression.name}</h2><div style="font-size:10.5px;font-style:italic;color:${SC.expression.p}">${P.numbers.expression.traits.join('  |  ')}</div></div></div>
  ${cc(`<p class="bt" style="margin-bottom:0">Expression Number 3 reveals a natural gift for communication. Words come easily to Sarah, whether written, spoken, or expressed through creative mediums. She makes complex ideas feel simple and has an innate ability to lift the energy of any room. Her challenge is follow-through; she starts more projects than she finishes because the creative spark excites her more than the grind of completion.</p>`)}
  <div class="ir">
    <div class="ib"><div class="il">Element</div><div class="iv">${P.element}</div></div>
    <div class="ib"><div class="il">Power Color</div><div class="iv">Violet</div></div>
    <div class="ib"><div class="il">Best Career Fit</div><div class="iv" style="font-size:11px">Teaching, Writing, Arts</div></div>
  </div>
  ${jb(JP.expression,SC.expression.p)}
${epg()}

<!-- PAGE 7: SOUL URGE -->
${pg('soul-urge')}
  ${sh('SOUL URGE NUMBER',"The deepest desire Sarah's heart carries beneath everything she says and does",SC.soulUrge.p)}
  <div class="nhr">${nb(9,50,SC.soulUrge.p)}<div><h2 style="color:#e0e0ef;font-size:16px;margin-bottom:0">${P.numbers.soulUrge.name}</h2><div style="font-size:10.5px;font-style:italic;color:${SC.soulUrge.p}">${P.numbers.soulUrge.traits.join('  |  ')}</div></div></div>
  ${cc(`<p class="bt" style="margin-bottom:0">Soul Urge 9 means Sarah's deepest motivation is impact. She wants her life to matter beyond her own experience. This creates a unique tension: she often prioritizes others' needs over her own, sometimes to the point of neglecting herself entirely. The key insight is that her giving nature isn't a weakness, but it requires boundaries to remain sustainable. The ability she's been underusing is her capacity to inspire transformation in others simply by being authentic.</p>`,`background:${SC.soulUrge.bg};border-color:${SC.soulUrge.b}`)}
  <div style="margin-top:32px">${co("The Hidden Talent Sarah Likely Doesn't Recognize","Her mere presence shifts the energy in a room. People confide in Sarah without knowing why. This isn't charm; it's energetic resonance. Her Soul Urge number says she's been underusing this her entire life.",SC.soulUrge.p,SC.soulUrge.bg)}</div>
  ${jb(JP.soulUrge,SC.soulUrge.p)}
  <div style="margin-top:auto">
    <div style="text-align:center;border:1px solid rgba(244,114,182,0.15);border-radius:10px;padding:14px;background:transparent">
      <div style="font-family:'Inter',sans-serif;font-size:7.5px;letter-spacing:3px;text-transform:uppercase;color:rgba(244,114,182,0.6);margin-bottom:3px">Your Rarest Trait</div>
      <div style="font-family:'Cinzel',serif;font-size:34px;font-weight:700;color:#d4af37">${COMBO.rPct}%</div>
      <div style="font-family:'Cinzel',serif;font-size:10.5px;color:#d4af37;margin-bottom:6px">of people share this exact combination</div>
      <p class="bt" style="font-size:10.5px;margin-bottom:0;text-align:left">${COMBO.rDesc}</p>
    </div>
  </div>
${epg()}

<!-- PAGE 8: BIRTHDAY + PERSONALITY -->
${pg('birthday')}
  ${sh('BIRTHDAY NUMBER',"Sarah's special gift and the unique advantage she carries",SC.birthday.p)}
  <div class="nhr">${nb(22,50,SC.birthday.p)}<div><h2 style="color:#e0e0ef;font-size:16px;margin-bottom:0">${P.numbers.birthday.name}</h2><div style="font-size:10.5px;font-style:italic;color:${SC.birthday.p}">${P.numbers.birthday.traits.join('  |  ')}</div></div></div>
  ${cc(`<p class="bt" style="margin-bottom:0">Birthday 22 is a Master Number, one of the rarest in numerology. It grants Sarah the ability to take abstract visions and build them into tangible reality. She doesn't just dream; she architects. Her special gift is the patience to construct something meaningful over time when others lose interest.</p>`,`background:${SC.birthday.bg};border-color:${SC.birthday.b}`)}
  ${jb(JP.birthday,SC.birthday.p)}
  <div style="margin-top:14px">${sh('PERSONALITY NUMBER','How the world perceives Sarah before they know her',SC.personality.p)}</div>
  <div class="nhr">${nb(5,50,SC.personality.p)}<div><h2 style="color:#e0e0ef;font-size:16px;margin-bottom:0">${P.numbers.personality.name}</h2><div style="font-size:10.5px;font-style:italic;color:${SC.personality.p}">${P.numbers.personality.traits.join('  |  ')}</div></div></div>
  ${cc(`<p class="bt" style="margin-bottom:0">People perceive Sarah as dynamic and restless. She gives off an energy of freedom that both attracts and intimidates. First impressions of her tend to underestimate her depth because her surface energy is so vibrant.</p>`,`background:${SC.personality.bg};border-color:${SC.personality.b}`)}
  ${jb(JP.personality,SC.personality.p)}
${epg()}

<!-- PAGE 9: MATURITY -->
${pg('maturity-page')}
  ${sh('MATURITY NUMBER','The person Sarah is becoming as her numbers converge',SC.maturity.p)}
  <div class="nhr">${nb(1,50,SC.maturity.p)}<div><h2 style="color:#e0e0ef;font-size:16px;margin-bottom:0">${P.numbers.maturity.name}</h2><div style="font-size:10.5px;font-style:italic;color:${SC.maturity.p}">${P.numbers.maturity.traits.join('  |  ')}</div></div></div>
  ${cc(`<p class="bt" style="margin-bottom:0">Sarah's Maturity Number reveals that as she ages, she will step more fully into leadership and independence. The introspective nature of her Life Path 7 will merge with a bold, pioneering energy. By her mid-40s, she'll feel a growing urge to forge her own path rather than follow established systems.</p>`,`background:${SC.maturity.bg};border-color:${SC.maturity.b}`)}
  ${jb(JP.maturity,SC.maturity.p)}
  ${co('The Convergence Point',"As Sarah's Life Path 7 (The Seeker) and Expression 3 (The Communicator) merge into Maturity 1 (The Pioneer), a clear trajectory emerges: she is evolving from someone who seeks and shares truth into someone who creates entirely new frameworks for understanding it. This isn't a subtle shift — it's the difference between studying the map and drawing a new one.",SC.maturity.p,SC.maturity.bg)}
  ${cc(`<div style="text-align:center"><div style="font-family:'Cinzel',serif;font-size:11px;color:${SC.maturity.p};letter-spacing:2px;text-transform:uppercase;margin-bottom:4px">What This Means Practically</div><p class="bt" style="margin-bottom:0;font-size:11px">By her late 30s and into her 40s, Sarah will feel increasing frustration working within other people's systems. The urge to create her own — whether it's a business, a body of work, or a new approach — will become impossible to ignore. This is not restlessness; it's her numbers converging on their final form.</p></div>`,'background:linear-gradient(135deg,rgba(251,191,36,0.06),rgba(212,175,55,0.04))')}
  <h2 style="color:${SC.maturity.p};margin-top:8px">Your Growth Timeline</h2>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
    ${[['20s','The Seeking Phase','Life Path 7 dominates — deep exploration, absorbing knowledge, building her inner world.'],['30s','The Expression Phase','Expression 3 amplifies. She finds her voice and creative output increases dramatically.'],['40s','The Pioneer Emerges','Maturity 1 activates. The urge to lead and build something entirely her own becomes undeniable.'],['50s+','The Synthesis','All numbers converge. Sarah becomes a natural authority sought out for decades of wisdom.']].map(([decade,theme,desc])=>`<div class="co" style="border-color:${SC.maturity.p};background:${SC.maturity.bg};margin-bottom:0"><div class="cot" style="color:${SC.maturity.p}">${decade}: ${theme}</div><div class="cox" style="font-size:9.5px">${desc}</div></div>`).join('')}
  </div>
${epg()}

<!-- PAGE 10: UNIQUE COMBINATION -->
${pg('unique-combo')}
  ${sh("YOUR UNIQUE COMBINATION","How Sarah's numbers interact to form a rare archetype",'#e879f9')}
  <div style="text-align:center;margin-bottom:10px">
    <div style="font-family:'Cinzel',serif;font-size:22px;color:#e879f9;letter-spacing:1px">${COMBO.arch}</div>
    <div style="font-size:10.5px;color:#9090a8;font-style:italic">Life Path 7 + Soul Urge 9</div>
  </div>
  ${cc(`<p class="bt" style="margin-bottom:0">${COMBO.desc}</p>`,'background:rgba(232,121,249,0.04);border-color:rgba(232,121,249,0.2)')}
  <h2 style="color:#e879f9;margin-top:10px">How Sarah's Numbers Interact</h2>
  ${COMBO.ints.map(i=>co(i.pair,i.ins,'#e879f9','rgba(232,121,249,0.04)')).join('')}
  ${cc(`<div style="text-align:center"><div style="font-family:'Cinzel',serif;font-size:10.5px;color:#e879f9;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">The Synthesis</div><p class="bt" style="margin-bottom:0;font-size:11.5px">Sarah is not just a thinker (7), a communicator (3), or a healer (9). She is someone who seeks truth in solitude, translates it through creative expression, and offers it in service to others. This three-part flow — <em>seek, translate, serve</em> — is the signature pattern of her entire numerological identity.</p></div>`,'background:linear-gradient(135deg,rgba(232,121,249,0.06),rgba(212,175,55,0.06))')}
${epg()}

<!-- PAGE 11: RELATIONSHIP MATRIX -->
${pg('relationship')}
  ${sh('RELATIONSHIP MATRIX',"How Sarah's energy aligns, clashes, and repeats across her closest bonds",SC.relationship.p)}
  <p class="bt">Sarah's Life Path 7 creates specific energetic dynamics with every other number. Below is her compatibility matrix across three domains: romantic love, friendship, and family.</p>
  <div style="display:flex;gap:12px;margin-bottom:6px;justify-content:flex-end">
    <div style="display:flex;align-items:center;gap:4px"><div style="width:10px;height:10px;border-radius:2px;background:#34d399"></div><span style="font-family:'Inter',sans-serif;font-size:7.5px;color:#9090a8">Very High</span></div>
    <div style="display:flex;align-items:center;gap:4px"><div style="width:10px;height:10px;border-radius:2px;background:#a3e635"></div><span style="font-family:'Inter',sans-serif;font-size:7.5px;color:#9090a8">High</span></div>
    <div style="display:flex;align-items:center;gap:4px"><div style="width:10px;height:10px;border-radius:2px;background:#fbbf24"></div><span style="font-family:'Inter',sans-serif;font-size:7.5px;color:#9090a8">Medium</span></div>
    <div style="display:flex;align-items:center;gap:4px"><div style="width:10px;height:10px;border-radius:2px;background:#f87171"></div><span style="font-family:'Inter',sans-serif;font-size:7.5px;color:#9090a8">Low</span></div>
  </div>
  <table class="mt">
    <thead><tr><th>Life Path</th><th>Love</th><th>Friendship</th><th>Family</th><th>Dynamic</th></tr></thead>
    <tbody>${RM.map(r=>`<tr><td style="text-align:center;font-family:'Cinzel',serif;font-size:12px;color:#e0e0ef">${r.lp}</td>${compatCell(r.l)}${compatCell(r.f)}${compatCell(r.fm)}<td style="font-size:8.5px;font-style:italic">${r.d}</td></tr>`).join('')}</tbody>
  </table>
  <div style="margin-top:14px"></div>
  ${co("The Pattern That Repeats Across Sarah's Bonds","As a 7, Sarah attracts people who sense her depth but often misread her need for solitude as rejection. This creates a recurring cycle: deep connection followed by withdrawal followed by confusion. Recognizing this pattern is the first step to breaking it.",SC.relationship.p,SC.relationship.bg)}
  ${co("Sarah's Ideal Partner Profile","The numbers suggest Sarah's deepest connections form with Life Path 2s and 7s. A 2 offers the emotional safety she craves but struggles to ask for. Another 7 provides the rare gift of being truly understood. The key in any relationship: Sarah must communicate her need for space before withdrawing — not after.",'#d4af37','rgba(212,175,55,0.05)')}
${epg()}

<!-- PAGE 12: CAREER & PURPOSE -->
${pg('career')}
  ${sh('CAREER & PURPOSE',"The path Sarah's numbers say she was designed for",SC.career.p)}
  <p class="bt">Sarah's numerological profile points to careers that reward deep thinking, independent work, and the pursuit of truth. She is not wired for roles that prioritize social performance over substance.</p>
  <h2 style="color:${SC.career.p}">Ideal Career Paths</h2>
  ${CARS.map(c=>cc(`<div style="display:flex;gap:10px;align-items:flex-start"><div class="licon">${c.icon}</div><div><div style="font-family:'Cinzel',serif;font-size:11px;color:${SC.career.p};margin-bottom:2px">${c.title}</div><div class="bt" style="font-size:10.5px;margin-bottom:0">${c.desc}</div></div></div>`,`background:${SC.career.bg};border-color:${SC.career.b}`)).join('')}
  <h2 style="color:#f87171;margin-top:6px">Paths to Avoid</h2>
  ${co('',"High-volume sales, customer-facing roles that drain her energy, open-plan offices with constant interruption, and any position where she's valued for output quantity rather than quality. Sarah's numbers indicate these environments will lead to burnout within 18 months.",'#f87171','rgba(248,113,113,0.05)')}
  ${co('Your Purpose Statement',"Sarah is here to uncover hidden truths and share them in ways that transform how others see themselves. Her mind is her greatest tool. Her solitude is her greatest asset. Her compassion is her greatest legacy.",'#d4af37','rgba(212,175,55,0.05)')}
${epg()}

<!-- PAGE 13: LUCKY NUMBERS, COLORS & ELEMENTS -->
${pg('lucky')}
  ${sh('LUCKY NUMBERS, COLORS & ELEMENTS',"Sarah's personal power symbols mapped to real-life situations",SC.lucky.p)}
  <p class="bt" style="font-size:11px">These aren't party tricks. Sarah's power numbers and colors are energetic frequencies that align with her core vibration. When applied intentionally, they create subtle but real shifts in timing and outcomes.</p>
  <h2 style="color:${SC.lucky.p}">Your Power Numbers</h2>
  <div style="display:flex;gap:10px;justify-content:center;margin-bottom:6px">${P.powerNumbers.map(n=>nb(n,46,SC.lucky.p)).join('')}</div>
  <p class="bt" style="font-size:10px">Use these numbers when choosing dates for important meetings, selecting seats, making purchases, or setting goals.</p>
  <h2 style="color:${SC.lucky.p}">Your Power Colors</h2>
  ${P.powerColors.map(c=>cc(`<div style="display:flex;gap:10px;align-items:center"><div style="width:30px;height:30px;border-radius:6px;background:${c.hex};flex-shrink:0"></div><div><div style="font-family:'Cinzel',serif;font-size:11px;color:#e0e0ef">${c.name}</div><div class="bt" style="font-size:10px;margin-bottom:0">${c.desc}</div></div></div>`,'padding:8px 14px')).join('')}
  <h2 style="color:${SC.lucky.p};margin-top:4px">Your Ruling Element</h2>
  ${cc(`<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><span style="font-family:'Cinzel',serif;font-size:20px;color:#e0e0ef">WATER</span><span style="font-size:10px;color:${SC.lucky.p};font-style:italic">Intuition | Depth | Flow | Transformation</span></div><p class="bt" style="margin-bottom:0;font-size:10.5px">Water is the element of the subconscious, emotion, and hidden knowledge. It reflects Sarah's Life Path 7's natural affinity for diving beneath the surface. She processes the world through feeling and intuition first, logic second. Her power increases near water, in rainy weather, and during winter months.</p>`,`background:${SC.lucky.bg};border-color:${SC.lucky.b}`)}
${epg()}

<!-- PAGE 14: YEAR AHEAD -->
${pg('year-ahead')}
  ${sh('YEAR AHEAD FORECAST',"Sarah's Personal Year Cycle for 2026",SC.yearAhead.p)}
  <div style="text-align:center;margin-bottom:10px">
    ${nb(4,60,SC.yearAhead.p)}
    <div style="font-family:'Cinzel',serif;font-size:18px;color:#e0e0ef;margin-top:5px">Personal Year ${P.personalYear.value}</div>
    <div style="color:${SC.yearAhead.p};font-size:11px;font-style:italic">${P.personalYear.name}</div>
  </div>
  ${cc(`<p class="bt" style="margin-bottom:0">This is a year for building, not dreaming. The Universe is asking Sarah to take the insights and vision of the previous three years and construct something tangible. Discipline, routine, and practical effort are her allies. It may feel restrictive compared to last year's creative expansion, but what Sarah builds now will become the foundation for the next decade of her life.</p>`,`background:${SC.yearAhead.bg};border-color:${SC.yearAhead.b}`)}
  <h2 style="color:${SC.yearAhead.p};margin-top:8px">Quarterly Breakdown</h2>
  ${[['Q1: Jan - Mar','Foundations',"Set up systems, routines, and habits. Clear clutter from Sarah's physical and mental space."],['Q2: Apr - Jun','Construction',"Sarah's most productive quarter. Major progress on long-term goals is possible here."],['Q3: Jul - Sep','Testing',"Obstacles will test Sarah's commitment. Push through; they're strengthening her foundation."],['Q4: Oct - Dec','Completion',"Harvest the results of Sarah's discipline. Recognition and stability emerge."]].map(([q,th,d])=>`<div class="co" style="border-color:${SC.yearAhead.p};background:${SC.yearAhead.bg}"><div style="display:flex;justify-content:space-between"><div class="cot" style="color:${SC.yearAhead.p}">${q}</div><div style="color:#f87171;font-size:9.5px;font-weight:500">${th}</div></div><div class="cox">${d}</div></div>`).join('')}
${epg()}

<!-- PAGE 15: DASHBOARD -->
${pg('dashboard')}
  ${sh("SARAH'S NUMEROLOGY DASHBOARD",'All 6 core numbers at a glance — your complete numerological identity',SC.lifePath.p)}
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px">
    ${[['lifePath','Life Path'],['expression','Expression'],['soulUrge','Soul Urge'],['birthday','Birthday'],['personality','Personality'],['maturity','Maturity']].map(([k,l])=>`<div class="dc" style="border-top:3px solid ${SC[k].p};padding:10px">
      <div style="font-family:'Cinzel',serif;font-size:28px;font-weight:700;color:${SC[k].p}">${P.numbers[k].value}</div>
      <div style="font-family:'Cinzel',serif;font-size:8.5px;letter-spacing:2px;text-transform:uppercase;color:#e0e0ef">${l}</div>
      <div style="font-size:10px;font-style:italic;color:#9090a8">${P.numbers[k].name}</div>
      <div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:2px;justify-content:center">${P.numbers[k].traits.map(t=>`<span style="font-size:7px;color:${SC[k].p};background:${SC[k].bg};padding:2px 5px;border-radius:10px;border:1px solid ${SC[k].b}">${t}</span>`).join('')}</div>
    </div>`).join('')}
  </div>
  <div style="text-align:center;margin-top:10px">
    <div style="display:flex;align-items:center;gap:10px;justify-content:center;margin-bottom:6px"><div style="flex:0 0 50px;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.3))"></div><div style="color:#d4af37;font-size:8px">&#x2666;</div><div style="flex:0 0 50px;height:1px;background:linear-gradient(90deg,rgba(212,175,55,0.3),transparent)"></div></div>
    <div style="font-family:'Cinzel',serif;font-size:12px;color:#e879f9;letter-spacing:1px">${COMBO.arch}</div>
    <div style="font-size:10px;color:#9090a8;font-style:italic">Life Path 7 + Soul Urge 9 &bull; Element: ${P.element} &bull; Personal Year: ${P.personalYear.value}</div>
  </div>
  <div class="ir" style="margin-top:10px">
    <div class="ib"><div class="il">Element</div><div class="iv">${P.element}</div></div>
    <div class="ib"><div class="il">Power Colors</div><div class="iv" style="font-size:10px">Violet, Silver, Sea Green</div></div>
    <div class="ib"><div class="il">Personal Year</div><div class="iv">${P.personalYear.value}</div></div>
    <div class="ib"><div class="il">Rarest Trait</div><div class="iv" style="font-size:11px">Top ${COMBO.rPct}%</div></div>
  </div>
${epg()}

<!-- PAGE 16: QUICK REFERENCE CARD -->
${pg('quick-ref')}
  <div style="text-align:center;margin-bottom:6px">
    <div style="font-family:'Inter',sans-serif;font-size:10px;letter-spacing:5px;color:rgba(212,175,55,0.7);text-transform:uppercase">T H E &nbsp; O R A C L E</div>
    <div style="font-family:'Cinzel',serif;font-size:22px;font-weight:600;color:#e8e8f0;margin-top:4px">SARAH'S QUICK REFERENCE CARD</div>
    <div style="color:#d4af37;font-size:8px;margin:3px 0">&#x2666;</div>
    <div style="font-size:11px;color:#9090a8;font-style:italic">Print this page and pin it up — your complete numerological identity at a glance</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
    <div class="cc" style="background:linear-gradient(135deg,rgba(212,175,55,0.08),rgba(212,175,55,0.02));border-color:rgba(212,175,55,0.2);grid-column:span 2">
      <div style="font-family:'Cinzel',serif;font-size:10px;color:#d4af37;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">Key Insights</div>
      <div style="font-size:12px;color:#c0c0d8;line-height:1.5">Sarah is a <span style="color:#e879f9;font-weight:500">${COMBO.arch}</span> — one of the rarest archetypes in numerology (top ${COMBO.rPct}%). She seeks truth in solitude, translates it through creative expression, and offers it in service to others. Element: <span style="color:${SC.lucky.p}">${P.element}</span> &bull; Personal Year: <span style="color:${SC.yearAhead.p}">${P.personalYear.value}</span></div>
    </div>
    <div class="cc" style="background:rgba(52,211,153,0.06);border-color:rgba(52,211,153,0.2)">
      <div style="font-family:'Cinzel',serif;font-size:10px;color:#34d399;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">Core Strengths</div>
      <div style="font-size:11.5px;color:#c0c0d8;line-height:1.6">Deep intuition &bull; Analytical precision &bull; Creative communication &bull; Humanitarian vision &bull; Pattern recognition &bull; Master Builder discipline</div>
    </div>
    <div class="cc" style="background:rgba(248,113,113,0.06);border-color:rgba(248,113,113,0.2)">
      <div style="font-family:'Cinzel',serif;font-size:10px;color:#f87171;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">Watch For</div>
      <div style="font-size:11.5px;color:#c0c0d8;line-height:1.6">Emotional isolation &bull; Overthinking &bull; Giving too much &bull; Mistaking solitude for avoidance &bull; Abandoning creative projects &bull; Trust issues</div>
    </div>
    <div class="cc" style="background:rgba(167,139,250,0.06);border-color:rgba(167,139,250,0.2)">
      <div style="font-family:'Cinzel',serif;font-size:10px;color:#a78bfa;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">Best Careers</div>
      <div style="font-size:11.5px;color:#c0c0d8;line-height:1.6">Research &bull; Data science &bull; Software architecture &bull; Writing &bull; Psychology &bull; Therapy &bull; Philosophy &bull; Teaching</div>
    </div>
    <div class="cc" style="background:rgba(232,121,249,0.06);border-color:rgba(232,121,249,0.2)">
      <div style="font-family:'Cinzel',serif;font-size:10px;color:#e879f9;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">Life Purpose</div>
      <div style="font-size:11.5px;color:#c0c0d8;line-height:1.6">To uncover hidden truths and share them in ways that transform how others see themselves. Her mind is her greatest tool. Her solitude, her greatest asset.</div>
    </div>
  </div>
  <div style="display:flex;gap:8px;margin-top:8px">
    ${P.powerColors.map(c=>`<div style="display:flex;align-items:center;gap:6px;flex:1;background:rgba(15,15,35,0.4);border:1px solid rgba(212,175,55,0.08);border-radius:6px;padding:6px 8px"><div style="width:18px;height:18px;border-radius:4px;background:${c.hex};flex-shrink:0"></div><div><div style="font-family:'Cinzel',serif;font-size:9px;color:#e0e0ef">${c.name}</div><div style="font-size:7.5px;color:#8888a0">Power Color</div></div></div>`).join('')}
  </div>
  <div style="display:flex;gap:8px;margin-top:8px">
    <div style="flex:1;background:rgba(15,15,35,0.4);border:1px solid rgba(212,175,55,0.08);border-radius:6px;padding:6px 8px;text-align:center"><div style="font-family:'Inter',sans-serif;font-size:7px;letter-spacing:2px;color:#707088;text-transform:uppercase;margin-bottom:2px">Power Numbers</div><div style="font-family:'Cinzel',serif;font-size:12px;color:#d4af37">${P.powerNumbers.join(' &bull; ')}</div></div>
    <div style="flex:1;background:rgba(15,15,35,0.4);border:1px solid rgba(212,175,55,0.08);border-radius:6px;padding:6px 8px;text-align:center"><div style="font-family:'Inter',sans-serif;font-size:7px;letter-spacing:2px;color:#707088;text-transform:uppercase;margin-bottom:2px">Best Compatibility</div><div style="font-family:'Cinzel',serif;font-size:12px;color:#d4af37">Life Path 2 &bull; 7</div></div>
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

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.pdf({
    path: path.join(__dirname, 'The_Oracle_Numerology_Blueprint_Enhanced.pdf'),
    width: '612px',
    height: '792px',
    printBackground: true,
    displayHeaderFooter: false,
    margin: { top: 0, bottom: 0, left: 0, right: 0 }
  });
  await browser.close();
  console.log('PDF generated successfully!');
})();
