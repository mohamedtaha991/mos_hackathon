// المساعد الذكي: يفهم سؤال المستخدم بالعربي عن طريق OpenRouter، ويحوّله لفلاتر،
// وبعدين التطبيق نفسه يبحث في بيانات المنشآت ويعرض النتائج على الخريطة والقائمة.
// المفتاح يُقرأ من config.js (OPENROUTER_API_KEY). لا تشارك المفتاح مع أحد.
(function(){
  const $ = id => document.getElementById(id);
  const SPORTS = window.RD ? Object.values(RD.SPORT_COL) : ["كرة قدم","سباحة","كرة سلة","كرة طائرة","تنس","تنس طاولة","بادل","لياقة بدنية","كمال أجسام","كروس فت","ملاكمة","تايكوندو","كاراتيه","جمباز"];
  const AGES = ["أطفال","شباب","بالغون","كبار سن"];
  const AMEN = ["مسبح","مواقف سيارات","غرف تبديل","خزائن","كافتيريا","منطقة أطفال","مدرب شخصي","حصص جماعية","برامج غذائية","تدريب نسائي","علاج طبيعي"];
  const history = [];
  let lastFilters = null, lastTotal = null;

  function sysPrompt(){
    const S = window.APP_STATE || {};
    const dist = S.myDistName ? `المستخدم حدّد موقعه وهو في حي «${S.myDistName}».` : "المستخدم لم يحدد موقعه.";
    return `أنت مساعد ذكي داخل منصة «خريطة الأندية الرياضية» في السعودية. مهمتك فهم طلب المستخدم وتحويله لفلاتر بحث.
${dist}
أجب دائماً بكائن JSON فقط بدون أي نص قبله أو بعده، بهذا الشكل:
{"reply":"رد قصير ولطيف بالعربية الفصحى (جملة أو جملتين)","search":true,"filters":{
 "sport":null,        // واحدة من: ${SPORTS.join("، ")}
 "category":null,     // 1 أكاديمية، 2 نادي، 3 مركز
 "gender":null,       // 1 رجالي، 2 نسائي
 "age":null,          // واحدة من: ${AGES.join("، ")}
 "needs":false,       // true لو يطلب منشآت مهيأة لذوي الإعاقة
 "needType":null,     // لو حدد نوع الإعاقة: "إعاقة حركية" أو "صم" أو "مكفوفون"
 "sector":null,       // "gov" لو طلب أندية حكومية، "priv" لو طلب قطاع خاص
 "amenities":[],      // من: ${AMEN.join("، ")}
 "city":null,         // اسم المدينة لو ذكرها
 "district":null,     // اسم حي لو ذكره (بدون كلمة حي)
 "scope":"auto",      // "mydistrict" لو قال حيّي أو قريب مني جداً، "near" لو قال الأقرب أو قريب مني، "all" لو قال في كل المملكة، وإلا "auto"
 "name":null,         // جزء من اسم منشأة لو بحث بالاسم
 "maxPrice":null,     // أقصى اشتراك شهري بالريال لو ذكر ميزانية
 "sort":"auto",       // "nearest" أو "price" أو "auto"
 "limit":20
}}
لو السؤال تحية أو خارج موضوع المنشآت الرياضية اجعل "search":false وردّ بلطف موضّحاً ما يمكنك المساعدة فيه.
لا تخترع منشآت أو أرقاماً؛ فالتطبيق هو الذي يبحث ويعرض العدد الحقيقي.
المحادثة متراكمة: اقرأ الرسائل السابقة لتفهم السياق. لو الطلب الجديد متابعة أو تعديل (مثل «وأرخص؟» أو «طيب للأطفال» أو «ونسائي؟» أو «في حي ثاني»)، ابدأ من آخر فلاتر واحتفظ بها، وغيّر أو أضف فقط ما طلبه. ولو بدأ طلباً جديداً مختلفاً تماماً فابدأ من فلاتر فارغة.
${lastFilters ? `آخر فلاتر مستخدمة: ${JSON.stringify(lastFilters)} وكانت النتيجة ${lastTotal} منشأة.` : "لا توجد فلاتر سابقة."}`;
  }

  async function ask(q){
    const cfg = window.APP_CONFIG || {};
    const key = (cfg.OPENROUTER_API_KEY || "").trim();
    if (!key) throw new Error("NO_KEY");
    history.push({ role:"user", content:q });
    const body = { model: (cfg.OPENROUTER_MODEL || "google/gemma-4-31b-it"), temperature: 0.2, max_tokens: 600,
      messages: [{ role:"user", content: "تعليمات النظام (اتبعها بدقة):\n" + sysPrompt() }, { role:"assistant", content:'{"reply":"جاهز","search":false}' }].concat(history.slice(-12)) };
    const call = b => fetch("https://openrouter.ai/api/v1/chat/completions", {
      method:"POST", headers:{ "Authorization":"Bearer " + key, "Content-Type":"application/json", "X-Title":"Sports Clubs Map Demo" }, body: JSON.stringify(b) });
    let r = await call(Object.assign({ response_format:{ type:"json_object" } }, body));
    if (!r.ok && r.status === 400) r = await call(body);  // لو المزوّد مش بيدعم JSON mode نجرب من غيره
    const j = await r.json();
    if (!r.ok) throw new Error((j.error && j.error.message) || ("HTTP " + r.status));
    const txt = (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || "";
    console.log("[المساعد] رد الموديل:", txt);
    history.push({ role:"assistant", content: txt });
    const m = txt.match(/\{[\s\S]*\}/);
    if (!m) return { reply: txt.trim() || "لم أفهم الطلب، جرّب صياغة أخرى.", search:false };
    try { return JSON.parse(m[0].replace(/\/\/[^\n"]*$/gm, "").replace(/,\s*([}\]])/g, "$1")); } catch (e) { return { reply: "لم أفهم الطلب، جرّب صياغة أخرى.", search:false }; }
  }

  const norm = s => (s||"").replace(/^حي\s*|^حى\s*/,"").replace(/[ىي]/g,"ي").replace(/[ةه]$/,"ه").trim();
  function run(f){
    const S = window.APP_STATE, ALL = window.APP_ALL(), dummyFor = window.dummyFor, km = window.APP_KM;
    f = normF(f || {});
    const strict = filterAll(f, S, ALL, dummyFor, km);
    if (strict.res.length) return strict;
    // لو مفيش نتايج نخفف الشروط الثانوية بالتدريج
    for (const drop of [["amenities"],["amenities","maxPrice"],["amenities","maxPrice","age"],["amenities","maxPrice","age","district"],["amenities","maxPrice","age","district","city","name"],["amenities","maxPrice","age","district","city","name","sport","needs"]]) {
      const g = Object.assign({}, f); drop.forEach(k => g[k] = k === "amenities" ? [] : k === "needs" ? false : null); if (drop.includes("district") && g.scope === "mydistrict") g.scope = "near";
      const r = filterAll(g, S, ALL, dummyFor, km);
      if (r.res.length) { r.relaxed = drop; return r; }
    }
    return strict;
  }
  function normF(f){
    const s = v => (v == null ? "" : String(v)).trim();
    const has = (v, ...ks) => ks.some(k => s(v).includes(k));
    const o = Object.assign({}, f);
    const c = s(f.category);
    o.category = /^[123]$/.test(c) ? +c : has(c,"أكاديم","اكاديم") ? 1 : has(c,"ناد","club") ? 2 : has(c,"مركز","مراكز","جيم","صال") ? 3 : null;
    const g = s(f.gender);
    o.gender = /^[12]$/.test(g) ? +g : has(g,"نسا","نساء","بنات","سيدات","female","women") ? 2 : has(g,"رجال","شباب","male","men") ? 1 : null;
    const sp = s(f.sport).replace(/^ال/,"");
    o.sport = sp ? (SPORTS.find(x => x === s(f.sport)) || SPORTS.find(x => x.includes(sp) || sp.includes(x.replace(/^ال/,""))) || (has(sp,"قدم") ? "كرة قدم" : has(sp,"سلة") ? "كرة سلة" : has(sp,"طائرة") ? "كرة طائرة" : has(sp,"جيم","لياق","رياضة بدنية") ? "لياقة بدنية" : has(sp,"سبا","مسبح") ? "سباحة" : null)) : null;
    const ag = s(f.age);
    o.age = ag ? (AGES.find(x => ag.includes(x)) || (has(ag,"طفل","أطفال","صغار","kids") ? "أطفال" : has(ag,"كبار","مسن") ? "كبار سن" : has(ag,"شاب","مراهق") ? "شباب" : has(ag,"بالغ","كبير") ? "بالغون" : null)) : null;
    const nt = s(f.needType);
    o.needType = has(nt,"حرك","كرسي","مقعد") ? "إعاقة حركية" : has(nt,"صم","سمع") ? "صم" : has(nt,"كفيف","مكفوف","بصر","عمى") ? "مكفوفون" : null;
    o.needs = f.needs === true || s(f.needs) === "true" || !!o.needType;
    const sc = s(f.sector);
    o.sector = has(sc,"gov","حكوم","عام") ? "gov" : has(sc,"priv","خاص") ? "priv" : null;
    o.amenities = (Array.isArray(f.amenities) ? f.amenities : s(f.amenities) ? [f.amenities] : []).map(x => AMEN.find(y => s(x).includes(y) || y.includes(s(x)))).filter(Boolean);
    o.maxPrice = +String(f.maxPrice||"").replace(/[^\d.]/g,"") || null;
    o.limit = +f.limit || 20;
    o.scope = ["mydistrict","near","all","auto"].includes(f.scope) ? f.scope : "auto";
    o.sort = ["nearest","price","auto","name"].includes(f.sort) ? f.sort : "auto";
    ["city","district","name"].forEach(k => { const v = s(f[k]); o[k] = v && v !== "null" ? v : null; });
    return o;
  }
  function filterAll(f, S, ALL, dummyFor, km){
    let res = ALL.slice();
    const scope = f.scope === "auto" ? (S.me && !f.city && !f.district ? "near" : "all") : f.scope;
    if (scope === "mydistrict" && S.hoodSet && S.hoodSet.size) res = res.filter(a => S.hoodSet.has(a.OBJECTID));
    if (f.city) res = res.filter(a => norm(a.cityName).includes(norm(f.city)) || norm(f.city).includes(norm(a.cityName)) && a.cityName);
    if (f.district) res = res.filter(a => norm(a.districtName) === norm(f.district) || norm(a.districtName).includes(norm(f.district)));
    if (f.name) res = res.filter(a => (a.facilityName||"").includes(f.name));
    if (f.category) res = res.filter(a => a.facilityCategory == f.category);
    if (f.gender) res = res.filter(a => a.facilityGender == f.gender);
    if (f.sport) res = res.filter(a => dummyFor(a).sports.includes(f.sport));
    if (f.age) res = res.filter(a => dummyFor(a).ages.includes(f.age));
    if (f.needs) res = res.filter(a => dummyFor(a).needs);
    if (f.needType) res = res.filter(a => (dummyFor(a).needs || "").includes(f.needType));
    if (f.sector) res = res.filter(a => a.sectorType === (f.sector === "gov" ? 1 : 2));
    (f.amenities||[]).forEach(x => { res = res.filter(a => dummyFor(a).amenities.some(y => y.includes(x)) || dummyFor(a).services.some(y => y.includes(x))); });
    if (f.maxPrice) res = res.filter(a => dummyFor(a).priceFrom <= f.maxPrice);
    const sort = f.sort === "auto" ? (S.me ? "nearest" : "name") : f.sort;
    if (sort === "nearest" && S.me) res.sort((x,y) => km(S.me,x) - km(S.me,y));
    else if (sort === "price") res.sort((x,y) => dummyFor(x).priceFrom - dummyFor(y).priceFrom);
    const total = res.length;
    if (scope === "near" && S.me) res = res.slice(0, Math.min(f.limit || 20, 50));
    return { res, total, scope };
  }

  function bubble(html, who){
    const d = document.createElement("div"); d.className = "aim " + who; d.innerHTML = html;
    $("aiLog").appendChild(d); $("aiLog").scrollTop = $("aiLog").scrollHeight; return d;
  }
  const esc = s => String(s??"").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  async function send(q){
    q = (q||"").trim(); if (!q) return;
    $("aiIn").value = ""; bubble(esc(q), "me");
    const wait = bubble('<i class="spin"></i> أفكّر…', "bot");
    try {
      const out = await ask(q);
      let html = esc(out.reply || "");
      if (!out.filters && out.search !== false && (out.sport || out.category || out.gender || out.city || out.district)) out.filters = out;
      if (out.search !== false && out.filters) {
        const { res, total, relaxed } = run(out.filters);
        lastFilters = out.filters; lastTotal = total;
        history.push({ role:"user", content:`(ملاحظة من التطبيق: نتيجة البحث ${total} منشأة${res[0] ? "، أقربها " + res[0].facilityName : ""})` });
        history.push({ role:"assistant", content:"تمام." });
        const km = window.APP_KM, S = window.APP_STATE;
        if (!res.length) html += `<div class="aisub">لم أجد منشآت مطابقة في البيانات الحالية. جرّب توسيع البحث.</div>`;
        else {
          if (relaxed) html += `<div class="aisub">لم أجد تطابقاً كاملاً، فخففت بعض الشروط.</div>`;
          html += `<div class="aisub">وجدت <b>${total}</b> منشأة${res.length < total ? ` (أعرض أقرب ${res.length})` : ""}:</div>` +
            res.slice(0,3).map(a => `<button class="aires" data-id="${a.OBJECTID}">${esc(a.facilityName||"بدون اسم")}${S.me ? ` · ${km(S.me,a).toFixed(1)} كم` : ""}</button>`).join("") +
            `<button class="aimap">عرض الكل على الخريطة والقائمة</button>`;
          window.APP_SHOW_IDS(res.map(a => a.OBJECTID), "نتائج المساعد");
        }
        wait.innerHTML = html;
        wait.querySelectorAll(".aires").forEach(b => b.onclick = () => window.APP_SELECT(+b.dataset.id));
        const mb = wait.querySelector(".aimap"); if (mb) mb.onclick = () => window.APP_SHOW_IDS(res.map(a => a.OBJECTID), "نتائج المساعد");
      } else wait.innerHTML = html;
    } catch (e) {
      wait.innerHTML = e.message === "NO_KEY"
        ? "المساعد يحتاج مفتاح OpenRouter. افتح ملف <b>config.js</b> وضع المفتاح في <b>OPENROUTER_API_KEY</b> ثم حدّث الصفحة."
        : "تعذّر الاتصال بالمساعد: " + esc(e.message);
    }
    $("aiLog").scrollTop = $("aiLog").scrollHeight;
  }

  window.addEventListener("DOMContentLoaded", init); if (document.readyState !== "loading") init();
  function init(){
    if (init.done || !$("aiBtn")) return; init.done = true;
    $("aiBtn").onclick = () => { const p = $("aiPanel"); p.hidden = !p.hidden; $("aiBtn").classList.toggle("on", !p.hidden); if (!p.hidden) $("aiIn").focus(); };
    $("aiNew").onclick = () => {
      history.length = 0; lastFilters = null; lastTotal = null;
      [...$("aiLog").children].slice(1).forEach(n => n.remove());
      bubble("بدأنا محادثة جديدة. اسألني عن أي منشأة رياضية 👋", "bot");
      $("aiIn").focus();
    };
    $("aiClose").onclick = () => { $("aiPanel").hidden = true; $("aiBtn").classList.remove("on"); };
    $("aiForm").onsubmit = e => { e.preventDefault(); send($("aiIn").value); };
    document.querySelectorAll("#aiPanel .aiex").forEach(b => b.onclick = () => send(b.textContent));
  }
})();
