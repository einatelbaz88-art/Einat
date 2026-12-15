/* Builds the storyboard slides from deck-data.js.
   <body data-n="7"> shows slide 7 alone with prev/next; <body data-n="all"> stacks every slide (for PDF). */
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const pad=n=>String(n).padStart(2,'0');
const TITLE='הבית הסודי של שומרי המיחזור';
const BG=[
 ['האולם הגדול','16:50','חיתוך רוחבי, בלי פס הכתוביות'],
 ['מסדרון הדלתות','7:25','הדלת עם דף החידה שוכפלה לשלוש דלתות. שלט השם שליד הדלת נחתך החוצה.'],
 ['פינת הטלפון','12:00','חיתוך רוחבי. רואים ילד ליד השולחן.'],
 ['החדר של מנשה (360°)','20:39–20:48','ארבע זוויות בשחור־לבן חוברו לטבעת אחת עם מעברים רכים'],
 ['הסלון','23:40','חיתוך רוחבי. רואים שלושה ילדים מהגב מול הלוח.'],
 ['עליית הגג','22:16','חיתוך רוחבי של החדר החשוך'],
 ['דדי החתול (אייקון)','4:27','חיתוך עגול של החתול מהודעת אסתר']
];

/* each entry: {kicker, body(html), cls} */
const S=[];
S.push({cls:'cover',raw:true,body:`<span class="kicker">סטוריבורד לאישור • גרסה 12 • 15 בדצמבר 2026</span>
 <h1>${TITLE}</h1>
 <p>חדר בריחה דיגיטלי שנבנה מתוך השידור. התלמידים עוברים בין חדרי הבית, פותרים משימות על מיחזור ופותחים את הכספת לפני שהדחפורים מגיעים. אפשר לשחק עם כל הכיתה על מסך אחד, בהנחיית המורה, או לבד, כל תלמיד בקצב שלו.</p>
 <div class="meta"><span>40 דקות משחק</span><span>עם כל הכיתה או לבד</span><span>6 פרקים • 10 קטעים מהשידור</span><span>מחשב, מקרן, טאבלט ונייד</span></div>`});
S.push({kicker:'לפני שמתחילים',body:`<h2>מה מבקשים לאשר</h2>
 <p class="lead">כל שקף בסטוריבורד הוא מסך אחד במשחק, לפי סדר המשחק. נשמח להערה על כל שקף שצריך בו תיקון, ובמיוחד לבדיקה של:</p>
 <ol class="ol">
  <li><b>התוכן המקצועי:</b> העובדות על מיחזור, החידות והתשובות הנכונות. הן מסומנות ברקע צהוב בכל שקף, ומרוכזות גם בנספח ב׳ בסוף.</li>
  <li><b>השימוש בקטעי השידור:</b> איזה קטע מתנגן בכל שלב, והקיצורים שעשינו בתוכו (נספח א׳). שקף של קטע מהשידור מסומן במסגרת אדומה.</li>
  <li><b>תמונות החדרים:</b> מסגרות שנלקחו מהשידור ומשמשות כרקע לחדרים. בשתיים מהן רואים ילדים מהשידור (מסכים ${FN('phoneRoom')} ו־${FN('salonRoom')}).</li>
  <li><b>ההנחיות למורה:</b> הברכה, ההסבר על המסע והשאלות לדיון בכל שלב (שקפים 4–5).</li><li><b>הנגישות:</b> תפריט ההתאמות, קורא המסך בחדר החשוך והצהרת הנגישות (שקף 6), והנחיות הנגישות לפיתוח ולבדיקה (שקף 7).</li><li><b>העיצוב והטון:</b> טירה סודית בשחור־לבן ירקרק וזהב, בהשראת הצילומים הישנים בשידור, עם הכתום של תמיר כצבע המוביל (כפתורים, תגים והדרך הבאה), ודדי החתול כדמות מלווה.</li>
 </ol>
 <p class="small">קישור למשחק עצמו: baitsodui-escape-room.vercel.app</p>`});
S.push({kicker:'המשחק במבט אחד',body:`<h2>איך המשחק בנוי</h2>
 <div class="flow"><span>פתיחה והודעת אסתר</span><i>←</i><span>3 דלתות החידה</span><i>←</i><span>פינת הטלפון והמשיבון</span><i>←</i><span>החדר של מנשה</span><i>←</i><span>הלוח בסלון</span><i>←</i><span>הכספת בעליית הגג</span><i>←</i><span>סיום ותעודה</span></div>
 <div class="cols">
  <div class="box"><h3>איך מתקדמים</h3><ul><li>מסיירים בבית: גוררים את התמונה כדי להסתכל מסביב, ולוחצים על נקודה זוהרת כדי לעבור חדר.</li><li>חדר נפתח רק אחרי שהמשימה הקודמת הושלמה. הנקודה הבאה תמיד זוהרת.</li><li>החדר של מנשה מסתובב 360 מעלות.</li><li>בפתיחה בוחרים: "יוצאים למסע עם כל הכיתה" או "יוצאים להרפתקה לבד" (מסך ${FN('clockSolo')}).</li><li>במסע עם הכיתה המורים מקבלים הנחיות לאורך כל הדרך (שני השקפים הבאים).</li></ul></div>
  <div class="box"><h3>תגים, ניקוד וזמן</h3><ul><li>כל משימה נותנת תג כתום עם ספרה. ארבע הספרות פותחות את הכספת.</li><li>הדחפור בסרגל העליון מתקרב לבית עם הזמן. כל רמז עולה 30 שניות.</li><li>כשהזמן נגמר, דדי החתול "מעכב את הדחפורים" ונותן 5 דקות נוספות.</li></ul></div>
  <div class="box"><h3>מלווים לאורך הדרך</h3><ul><li>דדי החתול קופץ עם רמז אחרי שתי טעויות, אחרי 40 שניות בלי תזוזה, או עם בדיחה.</li><li>חלוניות "הידעתם?" עם עובדה על מיחזור אחרי כל משימה.</li><li>כלי החוקרים הם חלק מהמשימות, ודדי מסמן כל כלי ברגע שצריך אותו (מסכים ${FN('huntOff')}–${FN('notebook')}).</li><li>צלילים: צעדים, חריקת דלת, אווירה בכל חדר, ומיאו וגרגור של דדי.</li></ul></div>
 </div>`});
/* the teacher guidance, word for word, on two slides */
const tstep=(s,i)=>`<div class="tst"><span class="tn">${i+1}</span><div><div class="twhen">${esc(s.when)} • מסך ${FN(s.k)}</div><h3>${esc(s.t)}</h3>${s.p?`<p>${esc(s.p)}</p>`:''}${s.li?`<ul>${s.li.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${s.tip?`<p class="ttip">${esc(s.tip)}</p>`:''}</div></div>`;
S.push({kicker:'ההנחיות למורה • במסע עם הכיתה',body:`<h2>מה המורה רואה בפתיחה</h2><div class="tgrid">${TEACHER.slice(0,2).map(tstep).join('')}</div>`});
S.push({kicker:'ההנחיות למורה • במסע עם הכיתה',body:`<h2>הכפתור "למורה": שאלות לשיחה, סיכום ומדריך</h2><div class="tgrid three">${TEACHER.slice(2).map((s,i)=>tstep(s,i+2)).join('')}</div>`});
/* accessibility */
S.push({kicker:'נגישות לכל תלמידי ישראל',body:`<h2>המשחק נגיש לכל התלמידים</h2><p class="lead" style="margin:0 0 10px">בנוי לעמידה בתקן הישראלי ת"י 5568 (WCAG 2.0 ברמה AA).</p><div class="tgrid">${A11Y.map(([h,p,li],i)=>`<div class="tst"><span class="tn">${i+1}</span><div><h3>${esc(h)}</h3><p>${esc(p)}</p><ul>${li.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`).join('')}</div>`});
S.push({kicker:'נגישות לכל תלמידי ישראל',body:`<h2>הנחיות נגישות לפיתוח ולבדיקה</h2><p class="lead" style="margin:0 0 8px">הדרישות שהמשחק עומד בהן, וכל שינוי עתידי צריך לעמוד בהן.</p><div class="tgrid req">${A11Y_REQ.map(([h,li],i)=>`<div class="tst"><span class="tn">${i+1}</span><div><h3>${esc(h)}</h3><ul>${li.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`).join('')}</div>`});
F.forEach((f,i)=>{const n=i+1,isClip=!!f.c,cl=isClip?CLIPS[f.c]:null;
 const checks=(f.check||[]).map(fx);if(f.k==='sorting')checks.push('הסדר: '+STAGES);
 S.push({kicker:CH[f.ch],note:`מסך ${n} מתוך ${F.length}`,body:`<div class="fr${isClip?' clip':''}${f.teach?' teach':''}">
  <figure class="shot"><img src="img/${isClip?'clip_'+f.c:f.k}.jpg" alt="${esc(f.t)}" width="1000" height="${isClip?563:625}"><span class="num">${n}</span></figure>
  <div class="notes">
   <div><span class="tag${isClip?' c':''}">${isClip?'קטע מהשידור':'מסך במשחק'}</span>${f.teach||f.k==='clock'?' <span class="tag t">הנחיה למורה</span>':''}<h2>${esc(f.t)}</h2></div>
   <dl><div><dt>מה רואים</dt><dd>${esc(fx(f.see))}</dd></div><div><dt>${isClip?'מה קורה אחריו':'מה עושים'}</dt><dd>${esc(fx(f.do))}</dd></div>
   ${cl?`<div><dt>מהשידור</dt><dd><span class="tc">${cl[2]}</span> • ${esc(cl[3])}</dd></div>`:''}</dl>
   ${checks.length?`<div class="check"><b>תוכן לבדיקה</b><ul>${checks.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>`:''}
  </div></div>`})});
const clipOrder=F.filter(f=>f.c).map(f=>f.c).flatMap(k=>k==='c7_vm_done'?['q1_miel','q2_yair','q3_yam','q4_dedi','q5_shili',k]:[k]);
S.push({kicker:'נספח א׳',body:`<h2>קטעי השידור במשחק</h2>
 <table class="dense"><thead><tr><th>מסך</th><th>הקטע</th><th>מתי מתנגן</th><th>מהשידור</th><th>מה שונה</th></tr></thead><tbody>
 ${clipOrder.map(k=>{const c=CLIPS[k],n=k[0]==='q'?FN('vm'):F.findIndex(f=>f.c===k)+1;return `<tr><td class="tc">${n}</td><td>${esc(c[0])}</td><td>${esc(c[1])}</td><td class="tc">${c[2]}</td><td>${esc(c[3])}</td></tr>`}).join('')}
 </tbody></table><p class="small">הזמנים הם מתוך קובץ השידור המלא עם הכתוביות.</p>`});
S.push({kicker:'נספח א׳',body:`<h2>תמונות רקע מהשידור</h2>
 <table><thead><tr><th>חדר במשחק</th><th>מהשידור</th><th>מה נעשה</th></tr></thead><tbody>
 ${BG.map(r=>`<tr><td>${esc(r[0])}</td><td class="tc">${r[1]}</td><td>${esc(r[2])}</td></tr>`).join('')}
 </tbody></table><p class="small">בכל התמונות נשאר לוגו המשרד בפינה. בתוך המשחק התמונות עוברות גוון ירקרק אחיד.</p>`});
S.push({kicker:'נספח ב׳ • התוכן המקצועי',body:`<h2>החידות, התגים וקוד הכספת</h2>
 <div class="cols two">
  <div class="box"><h3>החידות על הדלתות</h3><ul>${RIDDLES.map((r,i)=>`<li><b>דלת ${i+1}:</b> ${esc(r[0])}. <b>התשובה: ${esc(r[1])}</b></li>`).join('')}</ul></div>
  <div class="box"><h3>התגים הכתומים</h3><ul>${TAGS.map(t=>`<li><b>${esc(t[0])}: ${t[1]}.</b> ${esc(t[2])}.</li>`).join('')}<li><b>סדר הגלגלים בכספת:</b> קרטון משקה, פלסטיק, משיבון, מתכת. כלומר הקוד <span class="tc">3518</span>.</li></ul></div>
 </div>`});
S.push({kicker:'נספח ב׳ • התוכן המקצועי',body:`<h2>שאלות המשיבון</h2>
 <table><thead><tr><th>#</th><th>השאלה</th><th>אפשרויות</th><th>התשובה הנכונה</th></tr></thead><tbody>
 ${QS.map((q,i)=>`<tr><td class="tc">${i+1}</td><td>${esc(q[0])}</td><td>${esc(q[1])}</td><td><b>${esc(q[2])}</b></td></tr>`).join('')}
 </tbody></table>`});
S.push({kicker:'נספח ב׳ • התוכן המקצועי',body:`<h2>חלוניות "הידעתם?"</h2>
 <table><thead><tr><th style="width:190px">מתי</th><th>הטקסט</th></tr></thead><tbody>
 ${DYK.map(d=>`<tr><td>${esc(d[0])}</td><td>${esc(d[1])}</td></tr>`).join('')}
 </tbody></table>`});

const TOTAL=S.length;
function slideHTML(i){const s=S[i];
 return `<section class="slide ${s.cls||''}" id="s${i+1}" aria-label="שקף ${i+1}">
 ${s.raw?'':`<div class="top"><span class="kicker">${s.kicker}</span><span class="pg">${s.note||''}</span></div>`}
 ${s.body}
 <div class="foot"><span>${TITLE} • סטוריבורד לאישור</span><span class="tc">${i+1} / ${TOTAL}</span></div></section>`}

const mode=document.body.dataset.n;
if(mode==='all'){
 document.body.innerHTML=`<main class="all">${S.map((_,i)=>slideHTML(i)).join('')}</main>`;
}else{
 const n=Math.min(Math.max(parseInt(mode,10)||1,1),TOTAL),i=n-1;
 document.title=`${n} / ${TOTAL} • סטוריבורד ${TITLE}`;
 document.body.innerHTML=`<main class="viewer"><div class="fit" id="fit">${slideHTML(i)}</div></main>
 <nav class="nav" aria-label="דפדוף בין השקפים">
  <a href="${pad(n-1)}.html" ${n===1?'aria-disabled="true" tabindex="-1"':''}>→ הקודם</a>
  <span class="count tc">${n} / ${TOTAL}</span>
  <a href="${pad(n+1)}.html" ${n===TOTAL?'aria-disabled="true" tabindex="-1"':''}>הבא ←</a>
 </nav>`;
 const fit=()=>{const s=Math.min((innerWidth-32)/1280,(innerHeight-96)/720,1.5),f=document.getElementById('fit');
  f.style.width=1280*s+'px';f.style.height=720*s+'px';f.firstElementChild.style.transform=`scale(${s})`};
 fit();addEventListener('resize',fit);
 /* RTL: left arrow moves forward */
 addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;
  const go=k=>{if(k>=1&&k<=TOTAL)location.href=pad(k)+'.html'};
  if(e.key==='ArrowLeft'||e.key==='PageDown'||e.key===' ')go(n+1),e.preventDefault();
  else if(e.key==='ArrowRight'||e.key==='PageUp')go(n-1),e.preventDefault();
  else if(e.key==='Home')go(1);else if(e.key==='End')go(TOTAL)});
}
