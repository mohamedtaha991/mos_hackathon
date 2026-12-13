// بيانات تجريبية (Dummy Data) للعرض فقط — تُولَّد بشكل ثابت لكل منشأة من رقمها،
// وتتبع قواعد فريق البيانات: الرياضات تتوافق مع فئة المنشأة، والخدمات مع جنسها.
// تُستبدل بالبيانات الحقيقية عندما تُنشر جداول FacilitySports وFacilityPrices وغيرها أو يحدّثها النادي من البوابة.
(function(){
  function rng(seed){ let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ t >>> 15, 1 | t); r ^= r + Math.imul(r ^ r >>> 7, 61 | r); return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
  const pickN = (r, arr, n) => { const a = arr.slice(), out = []; while (out.length < n && a.length) out.push(a.splice(Math.floor(r() * a.length), 1)[0]); return out; };
  const round10 = x => Math.round(x / 10) * 10;

  const ACADEMY = ["كرة قدم","سباحة","تايكوندو","كاراتيه","جمباز","تنس","كرة سلة","ملاكمة"];
  const ACADEMY_W = ["سباحة","جمباز","تايكوندو","تنس","كرة سلة"];
  const CLUB = ["كرة قدم","سباحة","كرة سلة","كرة طائرة","تنس","لياقة بدنية","بادل","تنس طاولة"];
  const CLUB_W = ["سباحة","كرة سلة","كرة طائرة","تنس","لياقة بدنية","بادل","يوغا"];
  const MEN = ["سامي العتيبي","فهد الدوسري","ماجد الحربي","خالد المطيري","عبدالله الزهراني","ناصر الغامدي","سعد القرني","تركي الشهري","يوسف العنزي","بندر القحطاني","محمد السبيعي","رامي يوسف"];
  const WOMEN = ["نورة القحطاني","ريم الشهري","هند العنزي","منى السبيعي","لمى الحربي","سارة الدوسري","العنود المطيري","دانة الغامدي","جود الزهراني","أمل العتيبي"];
  const NEEDS = ["إعاقة حركية","صم","مكفوفون"];
  const OFFERS = ["خصم 20% على الاشتراك السنوي","حصة تجريبية مجانية","خصم 15% للعائلات","شهر مجاني مع اشتراك 6 أشهر","خصم 10% للطلاب"];
  const AMEN = ["مواقف سيارات","غرف تبديل","دش","خزائن","كافتيريا","واي فاي","ساونا","منطقة انتظار"];

  // الرياضة من اسم المنشأة: لو الاسم فيه رياضة (مثلاً «للسباحة» أو «أكاديمية كرة قدم») نلتزم بيها
  const NAME_HINTS = [
    [/سباح|مسبح|swim|aqua/i, "سباحة"], [/بادل|padel/i, "بادل"], [/تنس\s*(ال)?طاول|طاولة|ping\s*pong/i, "تنس طاولة"],
    [/تنس(?!\s*(ال)?طاول)|tennis/i, "تنس"], [/كر[ةه]\s*(ال)?قدم|football|soccer/i, "كرة قدم"], [/كر[ةه]\s*(ال)?سل[ةه]|سلة|basket/i, "كرة سلة"],
    [/طائر[ةه]|طايره|volley/i, "كرة طائرة"], [/كاراتي|كراتي|karate/i, "كاراتيه"], [/تايكوندو|تايكواندو|تكواندو|taekwondo/i, "تايكوندو"],
    [/جودو|judo/i, "جودو"], [/جمباز|gymnast/i, "جمباز"], [/ملاكم|بوكس|box/i, "ملاكمة"], [/فنون\s*قتالي|قتالي|mma|kick/i, "فنون قتالية"],
    [/يوغا|يوجا|yoga/i, "يوغا"], [/بيلاتس|pilates/i, "بيلاتس"], [/زومبا|zumba/i, "زومبا"], [/كروس\s*فت|كروسفت|crossfit/i, "كروس فت"],
    [/كمال\s*(ال)?[أا]جسام|bodybuild/i, "كمال أجسام"], [/فروسي|خيل|equestrian/i, "فروسية"], [/جيم|gym|لياق|فتنس|فيتنس|fitness|فيت(\s|$)|fit\b/i, "لياقة بدنية"]
  ];
  const nameSports = n => { const out = []; NAME_HINTS.forEach(([re, sp]) => { if (re.test(n || "") && !out.includes(sp)) out.push(sp); }); return out; };

  window.dummyFor = function(a){
    const ver = window.RD ? RD.ver : 0;
    if (a._dummy && a._dv === ver) return a._dummy;
    const r = rng(a.OBJECTID * 2654435761);
    const women = a.facilityGender === 2, cat = a.facilityCategory;
    let sports, ages, base, hours;
    if (cat === 3) {
      sports = women ? ["لياقة بدنية"].concat(pickN(r, ["يوغا","بيلاتس","زومبا"], 1 + Math.floor(r()*2))) : ["لياقة بدنية","كمال أجسام"].concat(r() < .5 ? [pick(r, ["كروس فت","ملاكمة","سباحة"])] : []);
      ages = ["شباب","بالغون"].concat(r() < .3 ? ["كبار سن"] : []);
      base = round10(150 + r() * 250);
      hours = women ? "السبت – الخميس 9:00 ص – 10:00 م" : pick(r, ["يومياً 6:00 ص – 12:00 ص","يومياً 5:00 ص – 1:00 ص","على مدار 24 ساعة"]);
    } else if (cat === 1) {
      sports = pickN(r, women ? ACADEMY_W : ACADEMY, 1 + Math.floor(r()*2));
      ages = ["أطفال","شباب"].concat(r() < .2 ? ["بالغون"] : []);
      base = round10(250 + r() * 350);
      hours = pick(r, ["الأحد – الخميس 4:00 م – 10:00 م","السبت – الخميس 3:00 م – 9:00 م"]);
    } else {
      sports = pickN(r, women ? CLUB_W : CLUB, 3 + Math.floor(r()*3));
      ages = ["أطفال","شباب","بالغون"].concat(r() < .25 ? ["كبار سن"] : []);
      base = round10(300 + r() * 400);
      hours = women ? "السبت – الخميس 8:00 ص – 10:00 م" : "يومياً 7:00 ص – 11:00 م";
    }
    const named = nameSports(a.facilityName);
    if (named.length) {
      // المراكز والأكاديميات: رياضات الاسم بس. الأندية: رياضات الاسم أولاً + رياضة أو اتنين من قائمة الأندية
      sports = cat === 2 ? named.concat(pickN(r, (women ? CLUB_W : CLUB).filter(x => !named.includes(x)), named.length > 1 ? 1 : 2)) : named.slice();
    }
    const needs = r() < .12 ? pick(r, NEEDS) : "";
    const names = women ? WOMEN : MEN;
    const coaches = sports.slice(0, 4).map(s => ({ name: "ك. " + pick(r, names), sport: s }));
    const plans = [
      ["حصة واحدة", round10(base * .2)], ["شهري", base], ["3 أشهر", round10(base * 2.7)], ["6 أشهر", round10(base * 5)], ["سنوي", round10(base * 9)]
    ].map(([type, price]) => ({ type, price }));
    const amenities = pickN(r, AMEN, 3 + Math.floor(r()*3));
    if (sports.includes("سباحة")) amenities.unshift("مسبح");
    if (needs) amenities.push("مداخل ودورات مياه مهيأة");
    const services = pickN(r, ["مدرب شخصي","برامج غذائية","حصص جماعية","تقييم لياقة"], 2).concat(women ? ["تدريب نسائي"] : []);
    const phone = "05X XXX " + String(Math.floor(r() * 1e4)).padStart(4, "0") + " (رقم تجريبي)";
    const offer = r() < .35 ? pick(r, OFFERS) : "";
    const res = { sports, ages, needs, hours, coaches, plans, priceFrom: base, amenities, services, phone, email: "info" + a.OBJECTID + "@example.com", offer, photos: [], edited: false };
    // البيانات الموجودة في الطبقة الجديدة (الأعمار، التهيئة، المواعيد، الرياضات، المرافق، الأسعار، المدربون) تغطي على المولّدة هنا
    const real = window.RD && RD.details(a);
    if (real) {
      Object.assign(res, real); res.real = true;
      const m = res.plans.find(p => p.type === "شهري") || res.plans.slice().sort((x,y) => x.price - y.price)[0];
      if (m) res.priceFrom = m.price;
    }
    // بيانات حدّثها النادي من بوابة الأندية (portal.html) بتغطي على التجريبية
    try {
      const o = JSON.parse(localStorage.getItem("clubPortal:" + a.OBJECTID) || "null");
      if (o) {
        ["sports","ages","needs","hours","coaches","plans","amenities","services","phone","email","offer","photos","gallery"].forEach(k => { if (o[k] !== undefined) res[k] = o[k]; });
        const m = res.plans.find(p => p.type === "شهري") || res.plans.slice().sort((x,y) => x.price - y.price)[0];
        if (m) res.priceFrom = m.price;
        res.edited = true;
      }
    } catch (e) {}
    a._dv = ver;
    return a._dummy = res;
  };

  // صورة توضيحية مرسومة (بدون صور من الإنترنت)
  window.dummyBanner = function(sport, color){
    const icons = {
      "سباحة": '<path d="M10 70c10-8 20-8 30 0s20 8 30 0 20-8 30 0" /><path d="M10 85c10-8 20-8 30 0s20 8 30 0 20-8 30 0" /><circle cx="78" cy="38" r="8" /><path d="M40 60l18-18 14 8" />',
      "كرة قدم": '<circle cx="60" cy="55" r="28" /><path d="M60 37l12 9-5 14H53l-5-14z" />',
      "كرة سلة": '<circle cx="60" cy="55" r="28" /><path d="M32 55h56M60 27v56M40 35c10 12 10 28 0 40M80 35c-10 12-10 28 0 40" />',
      "تنس": '<circle cx="55" cy="50" r="20" /><path d="M69 64l20 22" /><circle cx="90" cy="35" r="6" />',
      "لياقة بدنية": '<path d="M25 55h70M30 42v26M38 46v18M90 42v26M82 46v18" />',
      "كمال أجسام": '<path d="M25 55h70M30 42v26M38 46v18M90 42v26M82 46v18" />'
    };
    const ic = icons[sport] || '<circle cx="60" cy="40" r="10" /><path d="M60 50v20l-14 16M60 70l14 16M44 58h32" />';
    return `<svg viewBox="0 0 400 140" preserveAspectRatio="xMidYMid slice" width="100%" height="140" role="img" aria-label="صورة توضيحية: ${sport}">
      <rect width="400" height="140" fill="${color}"/><circle cx="330" cy="20" r="90" fill="#fff" opacity=".08"/><circle cx="40" cy="140" r="70" fill="#fff" opacity=".06"/>
      <g transform="translate(140,10)" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".9">${ic}</g></svg>`;
  };
})();

// أيقونات الرياضات (SVG)
(function(){
  const P = {
    ball: '<circle cx="12" cy="12" r="9"/>',
    dumbbell: '<path d="M3 12h18M5 8v8M8 6v12M16 6v12M19 8v8"/>',
    person: '<circle cx="12" cy="4.5" r="2"/>'
  };
  const I = {
    "كرة قدم": P.ball + '<path d="M12 7.5l3.5 2.5-1.3 4h-4.4l-1.3-4z M12 3v4.5 M15.5 10l4.5-1.5 M14.2 14l2.3 3.8 M9.8 14l-2.3 3.8 M8.5 10L4 8.5"/>',
    "كرة سلة": P.ball + '<path d="M3 12h18M12 3v18M6 5.5c3 3.5 3 9.5 0 13M18 5.5c-3 3.5-3 9.5 0 13"/>',
    "كرة طائرة": P.ball + '<path d="M12 3c-1 4 0 7 3 9M12 12c-4 1-6 4-6 7M12 12c3 2 6 2 8.5 0"/>',
    "سباحة": '<circle cx="16" cy="6" r="2"/><path d="M4 12l5-4 4 3 3-2M2 17c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M2 21c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>',
    "تنس": '<ellipse cx="9" cy="9" rx="6" ry="6"/><path d="M13.3 13.3L20 20M6 6l6 6M12 6L6 12"/><circle cx="19" cy="5" r="2"/>',
    "بادل": '<circle cx="10" cy="10" r="6.5"/><path d="M14.6 14.6L20 20M8 8h.01M12 8h.01M10 12h.01"/><circle cx="19.5" cy="5" r="1.8"/>',
    "تنس طاولة": '<circle cx="9.5" cy="9.5" r="6"/><path d="M13.7 13.7L19 19"/><circle cx="19" cy="6" r="2"/>',
    "لياقة بدنية": P.dumbbell,
    "كمال أجسام": P.dumbbell + '<path d="M10 12h4"/>',
    "كروس فت": '<path d="M7 20h10M9 20l1-7h4l1 7M10 13a2 2 0 0 1 4 0M12 4a3 3 0 1 1 0 6a3 3 0 0 1 0-6"/>',
    "ملاكمة": '<path d="M7 11V8a5 5 0 0 1 10 0v5a4 4 0 0 1-4 4H9a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h3M8 17v4h8v-4"/>',
    "تايكوندو": P.person + '<path d="M12 6.5v6l-3 7M12 12.5l9-3M12 9l-5 2"/>',
    "كاراتيه": P.person + '<path d="M12 6.5v7l-3 6M12 13.5l3 6M6 9l6 1 6-3M9 13.5h6"/>',
    "جمباز": P.person + '<path d="M12 6.5v7M7 3l5 5 5-5M12 13.5l-4 7M12 13.5l4 7"/>',
    "يوغا": P.person + '<path d="M12 6.5v6M5 10l7 2 7-2M5 19c2-3 5-4 7-4s5 1 7 4H5z"/>',
    "بيلاتس": '<circle cx="5" cy="13" r="2"/><path d="M7 14l6 1 6-6M13 15l6 3M3 20h18"/>',
    "زومبا": P.person + '<path d="M12 6.5v6l-4 7M12 12.5l5 6M12 9l6-4M12 9L6 11"/>'
  };
  window.sportPath = name => I[name] || P.person + '<path d="M12 6.5v7l-4 7M12 13.5l4 7M7 10h10"/>';
  window.sportIcon = function(name, size){
    const s = size || 16;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px;margin-left:4px">${I[name] || P.person + '<path d="M12 6.5v7l-4 7M12 13.5l4 7M7 10h10"/>'}</svg>`;
  };
})();

// شرائح الصور التوضيحية لمعرض النادي
window.dummySlides = function(a){
  const D = dummyFor(a);
  const tones = [["#0E6B4F","#3E9C7E"],["#1F4E8C","#4F7FBF"],["#B8541A","#E08A4F"],["#5B3E8C","#8C6FBF"],["#2F6F73","#5FA3A6"]];
  const scene = (body, t, label) => `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="صورة توضيحية: ${label}">
    <rect width="400" height="200" fill="${t[0]}"/><rect y="140" width="400" height="60" fill="${t[1]}" opacity=".55"/>
    <circle cx="340" cy="30" r="80" fill="#fff" opacity=".07"/><circle cx="60" cy="190" r="60" fill="#fff" opacity=".06"/>${body}</svg>`;
  const icon = (name) => `<g transform="translate(150,40) scale(4.2)" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity=".95">${sportPath(name)}</g>`;
  const ph = (k, i) => (window.photoFor && k) ? window.photoFor(k, a.OBJECTID + i) : null;
  const slides = D.sports.slice(0,2).map((sp, i) => ({ label: sp, photo: ph((window.SPORT_PHOTO_KEY||{})[sp], i), svg: scene(icon(sp), tones[(a.OBJECTID + i) % tones.length], sp) }));
  const hall = `<g fill="none" stroke="#fff" stroke-width="3" opacity=".9"><path d="M110 140V80l90-40 90 40v60"/><path d="M150 140v-40h40v40M210 100h40v25h-40z"/><path d="M90 140h220"/></g>`;
  // معرض حدده النادي من البوابة (يشمل صوره والصور التوضيحية اللي خلاها): يحل محل المعرض التلقائي
  if (Array.isArray(D.gallery)) {
    const G = D.gallery.map((g, k) => ({ label: g.label || (g.own ? "صورة من النادي" : "صورة"), own: !!g.own,
      photo: g.own ? { src: g.src } : { src: g.src, page: g.page, by: g.by, lic: g.lic }, svg: scene(hall, tones[(a.OBJECTID + k) % tones.length], g.label || "صورة") }));
    return G.length ? G : [{ label: "المبنى والمرافق", svg: scene(hall, tones[(a.OBJECTID + 3) % tones.length], "المبنى والمرافق") }];
  }
  const V = (window.PHOTOS && window.PHOTOS.venue) || [];
  if (V.length) V.forEach((v, k) => slides.push({ label: v.label, photo: v, svg: scene(hall, tones[(a.OBJECTID + 3 + k) % tones.length], v.label) }));
  else slides.push({ label: "المبنى والمرافق", svg: scene(hall, tones[(a.OBJECTID + 3) % tones.length], "المبنى والمرافق") });
  slides.unshift(...slides.splice(Math.min(2, D.sports.length))); // صور النادي (خارج/داخل) الأول
  // صور رفعها النادي من البوابة: تظهر الأول
  if (D.photos && D.photos.length) slides.unshift(...D.photos.map((src, k) => ({ label: "صورة من النادي", own: true, photo: { src }, svg: scene(hall, tones[(a.OBJECTID + k) % tones.length], "صورة من النادي") })));
  return slides;
};
