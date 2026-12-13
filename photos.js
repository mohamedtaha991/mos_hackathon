// صور حرة الترخيص من ويكيميديا كومنز (Wikimedia Commons).
// تُعرض كصور توضيحية للنشاط، وليست صور الأندية نفسها. الصور الحقيقية تأتي لاحقاً من بوابة النادي.
(function(){
  const T = "https://upload.wikimedia.org/wikipedia/commons/thumb/";
  const p = (path, file, page, by, lic, licUrl) => ({ src: T + path + "/" + file + "/960px-" + file, page: "https://commons.wikimedia.org/wiki/File:" + page, by, lic, licUrl });
  const BYSA4 = "https://creativecommons.org/licenses/by-sa/4.0", BYSA3 = "https://creativecommons.org/licenses/by-sa/3.0";
  window.PHOTOS = {
    football: [
      p("3/32","King_Fahd_International_Stadium_2020s.jpg","King_Fahd_International_Stadium_2020s.jpg","Meshari Alawfi","CC BY 4.0","https://creativecommons.org/licenses/by/4.0"),
      p("0/02","Mohammed_Bin_Fahd_Stadium%2C_Dammam%2C_Saudi_Arabia.jpg","Mohammed_Bin_Fahd_Stadium,_Dammam,_Saudi_Arabia.jpg","على المزارقه","CC BY-SA 4.0",BYSA4)
    ],
    swim: [
      p("c/c3","Swimming_Pool_lanes_and_starting_blocks.jpg","Swimming_Pool_lanes_and_starting_blocks.jpg","KeepActive Australia","CC BY-SA 4.0",BYSA4),
      { src: "https://upload.wikimedia.org/wikipedia/commons/2/29/Indoor_Swimming_Pool.JPG", page: "https://commons.wikimedia.org/wiki/File:Indoor_Swimming_Pool.JPG", by: "www.localfitness.com.au", lic: "CC BY-SA 3.0", licUrl: BYSA3 }
    ],
    basket: [
      p("2/29","Hamersley_indoor_basketball_court_1.jpg","Hamersley_indoor_basketball_court_1.jpg","Orderinchaos","CC BY-SA 4.0",BYSA4),
      p("0/05","Indoor_Basketball_Court_in_Karlovasi%2C_Samos.jpg","Indoor_Basketball_Court_in_Karlovasi,_Samos.jpg","Samos@Wikipedia Project","CC BY-SA 4.0",BYSA4)
    ],
    tennis: [
      p("5/5d","Hardcourt_tennis_court_curtiss_park_saline_michigan.JPG","Hardcourt_tennis_court_curtiss_park_saline_michigan.JPG","Dwight Burdette","CC BY 3.0","https://creativecommons.org/licenses/by/3.0")
    ],
    volley: [
      p("f/f5","The_Eastern_Command_Volleyball_Championship_2014-15_being_held_at_the_ENC_Indoor_Volleyball_court_%281%29.JPG","The_Eastern_Command_Volleyball_Championship_2014-15_being_held_at_the_ENC_Indoor_Volleyball_court_(1).JPG","Indian Navy","GODL-India","https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf")
    ],
    martial: [
      p("6/61","Karate%2C_entrenamiento_t%C3%A9cnico_de_Uke_%28bloqueos%29_y_Kihon_en_Musha_Dojo%2C.jpg","Karate,_entrenamiento_t%C3%A9cnico_de_Uke_(bloqueos)_y_Kihon_en_Musha_Dojo,.jpg","Norkiña","CC BY-SA 4.0",BYSA4),
      p("1/15","Concentraci%C3%B3n_antes_del_movimiento%2C_Club_de_Karate_Musha_Dojo-Karate_Kyokushin-Kan.jpg","Concentraci%C3%B3n_antes_del_movimiento,_Club_de_Karate_Musha_Dojo-Karate_Kyokushin-Kan.jpg","Ale RaFlo","CC BY-SA 4.0",BYSA4)
    ],
    fitness: [
      p("5/55","Gym_Fitness_Center_%2822370915258%29.jpg","Gym_Fitness_Center_(22370915258).jpg","Carl Lender","CC BY 2.0","https://creativecommons.org/licenses/by/2.0"),
      p("5/5a","Highgrove_Gym.jpg","Highgrove_Gym.jpg","Todtanis","CC BY-SA 3.0",BYSA3)
    ],
    yoga: [
      p("6/60","Yoga_Studio_in_Canoa.jpg","Yoga_Studio_in_Canoa.jpg","SurfGidget","CC BY-SA 4.0",BYSA4),
      p("a/a3","RAF_Mildenhall_spouses_master_resiliency%2C_mindfulness%2C_yoga_%285032915%29.jpg","RAF_Mildenhall_spouses_master_resiliency,_mindfulness,_yoga_(5032915).jpg","U.S. Air Force, A1C Brandon Esau","Public domain","")
    ],
    padel: [
      p("7/72","Padel_court.jpg","Padel_court.jpg","Samson Ssemakadde","CC0","https://creativecommons.org/publicdomain/zero/1.0/"),
      p("8/8a","Padel_court_Nsambya.jpg","Padel_court_Nsambya.jpg","Samson Ssemakadde","CC0","https://creativecommons.org/publicdomain/zero/1.0/")
    ],
    // مدينة الأمير عبدالله بن جلوي الرياضية – الأحساء (مبنى من الخارج + صالة من الداخل + الملعب)
    venue: [
      Object.assign(p("2/22","Prince_Abdullah_bin_Jalawi_Outside_Hall_15_April_2011.JPG","Prince_Abdullah_bin_Jalawi_Outside_Hall_15_April_2011.JPG","Abodi009","CC BY-SA 3.0",BYSA3), { label: "النادي من الخارج" }),
      Object.assign(p("a/ae","Prince_Abdullah_bin_Jalawi_inside_Hall_15_April_2011.JPG","Prince_Abdullah_bin_Jalawi_inside_Hall_15_April_2011.JPG","Abodi009","CC BY-SA 3.0",BYSA3), { label: "الصالة من الداخل" }),
      Object.assign(p("6/66","Prince_Abdullah_bin_Jalawi_Stadium_15_April_2011.JPG","Prince_Abdullah_bin_Jalawi_Stadium_15_April_2011.JPG","Abodi009","CC BY-SA 3.0",BYSA3), { label: "الملعب" })
    ]
  };
  window.SPORT_PHOTO_KEY = {"كرة قدم":"football","سباحة":"swim","كرة سلة":"basket","تنس":"tennis","كرة طائرة":"volley","كاراتيه":"martial","تايكوندو":"martial","ملاكمة":"martial","لياقة بدنية":"fitness","كمال أجسام":"fitness","كروس فت":"fitness","يوغا":"yoga","بيلاتس":"yoga","زومبا":"yoga","بادل":"padel"};
  // صورة لكل رياضة (أو null لو مفيش)، بتختار نسخة حسب رقم النادي علشان الأندية متتشابهش
  window.photoFor = function(key, id){ const L = window.PHOTOS[key]; return L && L.length ? L[id % L.length] : null; };
})();
