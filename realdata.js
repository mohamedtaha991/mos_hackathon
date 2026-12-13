// مصدر البيانات: طبقة SportsClubs_Hackathon3 (منشآت حكومية وخاصة + جداول الرياضات والمرافق والخدمات والأسعار والمدربين)
// item c3e0cc7c8d3b4fc6a55d373be0a3de95 — تُستخدم في كل الصفحات (الخريطة، المؤشرات، البوابة، المساعد).
(function(){
  const BASE = "https://services9.arcgis.com/noXHGZ82Bb5FgsVc/arcgis/rest/services/SportsClubs_Hackathon3/FeatureServer";
  const RD = window.RD = {
    BASE, FAC: BASE + "/0", DIST: BASE + "/10", CITY: BASE + "/2", GOV: BASE + "/9", REG: BASE + "/8",
    T: { sports: BASE + "/3", amen: BASE + "/4", serv: BASE + "/5", prices: BASE + "/6", coaches: BASE + "/7" },
    ver: 0, tables: null, dom: {}
  };
  const FAC_FIELDS = ["OBJECTID","facilityId","licenseNumber","facilityName","facilityCategory","facilityGender","sectorType","regionId","governorateId","cityId","districtId","districtName",
    "ageChildren","ageYouth","ageAdults","ageSeniors","accessMobility","accessDeaf","accessBlind","openTime","closeTime","open24h","phone","email","isDummy"];

  async function getJSON(url, params){
    const r = await fetch(url + (params ? "?" + new URLSearchParams(params) : ""));
    const j = await r.json(); if (j.error) throw new Error(j.error.message || "خطأ في الطبقة"); return j;
  }
  async function queryAll(url, p){
    let out = [], off = 0;
    while (true) {
      const j = await getJSON(url + "/query", Object.assign({ f:"json", where:"1=1", resultOffset:off, resultRecordCount:2000 }, p));
      const fs = j.features || []; out = out.concat(fs);
      if (!j.exceededTransferLimit && fs.length < 2000) break; if (!fs.length) break; off += fs.length;
    }
    return out;
  }
  RD.queryAll = queryAll;

  // أسماء المناطق والمحافظات والمدن مخزّنة كأكواد (domains) في الطبقة
  async function loadDomains(){
    if (RD._dom) return RD._dom;
    return RD._dom = getJSON(RD.FAC, { f:"json" }).then(j => {
      (j.fields || []).forEach(f => { if (f.domain && f.domain.codedValues) { const m = {}; f.domain.codedValues.forEach(c => m[c.code] = c.name); RD.dom[f.name] = m; } });
      return RD.dom;
    });
  }
  const dn = (f, v) => { const n = (RD.dom[f] || {})[v]; return !n || n === "غير معروف" ? "" : n; };

  RD.norm = function(a){
    a.regionName = dn("regionId", a.regionId);
    a.governorateName = dn("governorateId", a.governorateId);
    a.cityName = dn("cityId", a.cityId);
    if (a.districtName === "غير معروف") a.districtName = "";
    a.streetName = a.streetName || "";
    return a;
  };

  // كل المنشآت مع الإحداثيات (WGS84)
  RD.loadFacilities = async function(){
    await loadDomains();
    const fs = await queryAll(RD.FAC, { outFields: FAC_FIELDS.join(","), returnGeometry:"true", outSR:"4326" });
    return fs.filter(f => f.geometry).map(f => { const a = f.attributes; a.lat = f.geometry.y; a.lon = f.geometry.x; return RD.norm(a); });
  };

  // ===== أسماء الأعمدة بالعربية (بنفس أسماء الرياضات المستخدمة في التطبيق) =====
  RD.SPORT_COL = { football:"كرة قدم", futsal:"كرة قدم خماسية", basketball:"كرة سلة", volleyball:"كرة طائرة", handball:"كرة يد", tennis:"تنس", padel:"بادل", squash:"اسكواش",
    badminton:"ريشة طائرة", tableTennis:"تنس طاولة", swimming:"سباحة", diving:"غطس", waterPolo:"كرة ماء", athletics:"ألعاب قوى", gymnastics:"جمباز", rhythmicGymnastics:"جمباز إيقاعي",
    artisticGymnastics:"جمباز فني", boxing:"ملاكمة", wrestling:"مصارعة", judo:"جودو", karate:"كاراتيه", taekwondo:"تايكوندو", kickboxing:"كيك بوكسينغ", fencing:"مبارزة",
    archery:"رماية بالسهام", shooting:"رماية", cycling:"دراجات", equestrian:"فروسية", golf:"جولف", weightlifting:"رفع أثقال", powerlifting:"قوة بدنية", bodybuilding:"كمال أجسام",
    fitness:"لياقة بدنية", crossfit:"كروس فت", climbing:"تسلق", skating:"تزلج", esports:"رياضات إلكترونية" };
  RD.SPORT_CODE = {}; Object.values(RD.SPORT_COL).forEach((n, i) => RD.SPORT_CODE[i + 1] = n); RD.SPORT_CODE[99] = "كل الرياضات";
  RD.AMEN_COL = { swimmingPool:"مسبح", olympicSwimmingPool:"مسبح أولمبي", trainingPool:"مسبح تدريب", divingPool:"مسبح غطس", footballField:"ملعب كرة قدم", futsalCourt:"ملعب خماسي",
    basketballCourt:"ملعب كرة سلة", volleyballCourt:"ملعب كرة طائرة", handballCourt:"ملعب كرة يد", tennisCourt:"ملعب تنس", padelCourt:"ملعب بادل", squashCourt:"ملعب اسكواش",
    badmintonCourt:"ملعب ريشة", athleticsTrack:"مضمار ألعاب قوى", gymnasium:"صالة رياضية", fitnessGym:"صالة لياقة", strengthTrainingArea:"منطقة تمارين القوة", cardioTrainingArea:"منطقة الكارديو",
    martialArtsHall:"صالة فنون قتالية", boxingHall:"صالة ملاكمة", wrestlingHall:"صالة مصارعة", gymnasticsHall:"صالة جمباز", multiPurposeHall:"صالة متعددة الأغراض", sportsTrainingHall:"صالة تدريب",
    indoorSportsHall:"صالة مغلقة", outdoorSportsArea:"ملاعب مفتوحة", sportsMedicalCenter:"مركز طبي رياضي", physiotherapyCenter:"مركز علاج طبيعي", rehabilitationCenter:"مركز تأهيل",
    sportsNutritionCenter:"مركز تغذية رياضية", changingRooms:"غرف تبديل", showers:"دش", lockerRooms:"خزائن", spectatorStands:"مدرجات", parkingArea:"مواقف سيارات",
    athleteAccommodation:"سكن رياضيين", cafeteria:"كافتيريا", sportsEquipmentStore:"متجر أدوات رياضية", administrativeBuilding:"مبنى إداري", receptionArea:"منطقة استقبال", childrenArea:"منطقة أطفال" };
  RD.SERV_COL = { sportsConsulting:"استشارات رياضية", certifiedCoaches:"مدربون معتمدون", personalTraining:"مدرب شخصي", groupTraining:"حصص جماعية", professionalTraining:"تدريب احترافي",
    youthTraining:"تدريب الشباب", childrenTraining:"تدريب الأطفال", womenTraining:"تدريب نسائي", athleteDevelopment:"تطوير الرياضيين", talentDevelopment:"اكتشاف المواهب",
    sportsAssessment:"تقييم رياضي", fitnessAssessment:"تقييم لياقة", sportsNutrition:"برامج غذائية", sportsPsychology:"إرشاد نفسي رياضي", sportsRehabilitation:"تأهيل رياضي",
    physiotherapy:"علاج طبيعي", sportsMedicine:"طب رياضي", injuryPrevention:"الوقاية من الإصابات", fitnessPrograms:"برامج لياقة", trainingPrograms:"برامج تدريبية", sportsCamps:"معسكرات رياضية",
    sportsEvents:"فعاليات رياضية", competitions:"بطولات", membershipServices:"خدمات العضوية", onlineTraining:"تدريب عن بُعد", sportsEquipmentServices:"خدمات المعدات",
    athleteAccommodation:"سكن رياضيين", transportServices:"خدمات نقل", lockerServices:"خزائن", firstAidServices:"إسعافات أولية" };
  const SUB = { 1:"حصة واحدة", 2:"شهري", 3:"3 أشهر", 4:"6 أشهر", 5:"سنوي" };

  // جداول التفاصيل: تُحمَّل في الخلفية، وعند اكتمالها يُعاد عرض الصفحة
  RD.loadTables = function(){
    if (RD._tables) return RD._tables;
    const wide = (url, cols) => queryAll(url, { outFields: "facilityId," + Object.keys(cols).join(","), returnGeometry:"false" }).then(fs => {
      const m = {}; fs.forEach(f => { const a = f.attributes; m[a.facilityId] = Object.keys(cols).filter(k => a[k] === 1).map(k => cols[k]); }); return m; });
    const list = (url, fields, fn) => queryAll(url, { outFields: "facilityId," + fields, returnGeometry:"false" }).then(fs => {
      const m = {}; fs.forEach(f => { const a = f.attributes; (m[a.facilityId] = m[a.facilityId] || []).push(fn(a)); }); return m; });
    return RD._tables = Promise.all([
      wide(RD.T.sports, RD.SPORT_COL), wide(RD.T.amen, RD.AMEN_COL), wide(RD.T.serv, RD.SERV_COL),
      list(RD.T.prices, "sport,subscriptionType,ageGroup,price", a => a),
      list(RD.T.coaches, "coachName,sport", a => ({ name: "ك. " + a.coachName, sport: RD.SPORT_CODE[a.sport] || "" }))
    ]).then(([sports, amen, serv, prices, coaches]) => {
      const plans = {};
      Object.keys(prices).forEach(fid => {
        const best = {};   // أقل سعر لكل نوع اشتراك (البالغون أولاً إن وُجد)
        prices[fid].forEach(p => { const k = p.subscriptionType; const cur = best[k];
          if (!cur || (p.ageGroup === 3 && cur.ageGroup !== 3) || (p.ageGroup === cur.ageGroup && p.price < cur.price)) best[k] = p; });
        plans[fid] = Object.keys(best).sort((x,y) => x - y).map(k => ({ type: SUB[k] || "اشتراك", price: best[k].price }));
      });
      RD.tables = { sports, amen, serv, plans, coaches }; RD.ver++;
      return RD.tables;
    });
  };

  const hhmm = t => { if (!t) return ""; const [h, m] = String(t).split(":").map(Number); if (isNaN(h)) return t;
    const ap = h < 12 ? "ص" : "م"; const h12 = h % 12 || 12; return h12 + ":" + String(m || 0).padStart(2, "0") + " " + ap; };

  // تفاصيل المنشأة الحقيقية من الطبقة (أو null لو المنشأة مش من الطبقة الجديدة)
  RD.details = function(a){
    if (a.facilityId == null) return null;
    const out = {};
    const ages = []; if (a.ageChildren === 1) ages.push("أطفال"); if (a.ageYouth === 1) ages.push("شباب"); if (a.ageAdults === 1) ages.push("بالغون"); if (a.ageSeniors === 1) ages.push("كبار سن");
    if (a.ageChildren != null || a.ageYouth != null) out.ages = ages;
    const nd = []; if (a.accessMobility === 1) nd.push("إعاقة حركية"); if (a.accessDeaf === 1) nd.push("صم"); if (a.accessBlind === 1) nd.push("مكفوفون");
    if (a.accessMobility != null || a.accessDeaf != null || a.accessBlind != null) out.needs = nd.join("، ");
    if (a.open24h === 1) out.hours = "على مدار 24 ساعة";
    else if (a.openTime && a.closeTime) out.hours = "يومياً " + hhmm(a.openTime) + " – " + hhmm(a.closeTime);
    if (a.phone) out.phone = a.phone + (a.isDummy === 1 ? " (رقم تجريبي)" : "");
    if (a.email) out.email = a.email;
    const T = RD.tables;
    if (T) {
      const k = a.facilityId;
      if (T.sports[k] && T.sports[k].length) out.sports = T.sports[k];
      if (T.amen[k]) out.amenities = T.amen[k];
      if (T.serv[k]) out.services = T.serv[k];
      if (T.plans[k] && T.plans[k].length) out.plans = T.plans[k];
      if (T.coaches[k]) out.coaches = T.coaches[k];
    }
    return out;
  };
})();
