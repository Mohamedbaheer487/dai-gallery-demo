/* On your wall: real paintings photographed at the gallery, hung at true scale on a real room photo, with wall colour and picture light. */
window.FEATURE = (() => {
 // [title, crop, width/height ratio, ready sizes in cm wide]
 const A = { market: [['The market', 'السوق'], 'a-market.jpg', [60, 80, 110]], barber: [['The barber', 'الحلاق'], 'a-barber.jpg', [50, 70, 95]], village: [['Village landscape', 'منظر ريفي'], 'a-village.jpg', [60, 90, 120]], boat: [['Woman and boat', 'امرأة وقارب'], 'a-boat.jpg', [80, 110, 150]] };
 const W = { w: ['Gallery white', 'أبيض', '#ffffff'], s: ['Sand', 'رملي', '#e8d9bd'], g: ['Sage', 'مريمية', '#b9c7b2'], b: ['Deep blue', 'أزرق داكن', '#6f86a3'], t: ['Terracotta', 'طوبي', '#d59a7d'] };
 const ROOM = 420; // cm of wall seen across the photo
 return KIT.feat({
  st: { art: 'market', size: 'm', wall: 'w', light: 'day' },
  head: [['On your wall', 'على جدارك'], ['Hang it <em>before you buy it.</em>', 'علّقها <em>قبل أن تقتنيها.</em>'], ['Real works photographed at Dai, shown to scale on a living-room wall. Drag the painting where you want it.', 'أعمال حقيقية صُورت في ضي، معروضة بمقياسها على جدار غرفة معيشة. اسحب اللوحة إلى المكان الذي تريده.']],
  html: k => `<div class="da-r k-st" id="daR"><img src="media/room.jpg" alt="${k.tx(['A living room wall', 'جدار غرفة معيشة'])}"><div class="da-w" id="daW"></div><div class="da-a" id="daA"><img alt=""></div><div class="da-n" id="daN"></div><span class="da-c" id="daC" dir="ltr"></span></div>
   <div class="k-g da-g"><div class="k-card">${k.lab(['Artwork', 'العمل'])}${k.thumbs('art', Object.entries(A).map(([a, b]) => [a, b[0], b[1]]), 'da-t')}</div>
   <div class="k-card">${k.lab(['Size', 'المقاس'])}${k.seg('size', [['s', ['Small', 'صغير']], ['m', ['Medium', 'متوسط']], ['l', ['Large', 'كبير']]])}${k.lab(['Wall colour', 'لون الجدار'])}${k.sw('wall', Object.entries(W).map(([a, b]) => [a, b, b[2]]))}${k.lab(['Light', 'الإضاءة'])}${k.seg('light', [['day', ['Daylight', 'نهار']], ['eve', ['Evening, picture light', 'مساء بضوء اللوحة']]])}</div>
   <div class="k-card">${k.form({ day: ['See it at the gallery on', 'شاهدها في الجاليري يوم'], times: ['11:30', '13:00', '15:00', '17:00', '19:00'], btn: ['Ask about this work', 'اسأل عن هذا العمل'] })}</div></div>`,
  draw: k => {
   const a = A[k.st.art], i = 'sml'.indexOf(k.st.size), cm = a[2][i], el = k.$('#daA'), im = el.firstElementChild;
   im.onload = () => { k.$('#daC').textContent = `${cm} × ${Math.round(cm * im.naturalHeight / im.naturalWidth)} cm`; };
   if (!im.src.endsWith(a[1])) im.src = 'media/' + a[1]; else im.onload();
   el.style.width = cm / ROOM * 100 + '%'; k.$('#daW').style.background = W[k.st.wall][2]; k.$('#daR').classList.toggle('eve', k.st.light === 'eve');
  },
  bind: k => { const R = k.$('#daR'), el = k.$('#daA'); let on = false; el.onpointerdown = e => { on = true; el.setPointerCapture(e.pointerId); e.preventDefault(); }; el.onpointermove = e => { if (!on) return; const r = R.getBoundingClientRect(), x = Math.max(12, Math.min(50, (e.clientX - r.left) / r.width * 100)), y = Math.max(24, Math.min(68, (e.clientY - r.top) / r.height * 100)); el.style.left = x + '%'; el.style.top = y + '%'; R.style.setProperty('--px', x + '%'); R.style.setProperty('--py', y + '%'); }; el.onpointerup = el.onpointercancel = () => on = false; },
  rec: k => ({ services: ['collect'], work: A[k.st.art][0][0], wsize: k.$('#daC').textContent }),
  msg: k => k.tx([`I would like to ask about "${A[k.st.art][0][0]}", about ${k.$('#daC').textContent}. Viewing:`, `أود الاستفسار عن "${A[k.st.art][0][1]}"، بمقاس تقريبي ${k.$('#daC').textContent}. موعد المشاهدة:`])
 });
})();
