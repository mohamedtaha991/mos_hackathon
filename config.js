// إعدادات التطبيق
// ضع مفتاح ArcGIS API بين علامتي التنصيص لتفعيل حساب المسار من ArcGIS.
// لو تركته فارغاً، يستخدم التطبيق خدمة OSRM التجريبية المجانية، ولو فشلت يرسم خطاً مستقيماً.
//
// المساعد الذكي: ضع مفتاح OpenRouter بين علامتي التنصيص في OPENROUTER_API_KEY.
// المفتاح يظهر لأي حد يفتح الملف، فاستخدمه للعرض على جهازك فقط ولا ترفع الملف على موقع عام.
// تقدر تغيّر الموديل من OPENROUTER_MODEL (أي موديل من openrouter.ai/models).
window.APP_CONFIG = {
  ARCGIS_API_KEY: "",
  OPENROUTER_API_KEY: "",
  OPENROUTER_MODEL: "google/gemma-4-31b-it"
};
