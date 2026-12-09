// Page behaviour, carried over unchanged from the design prototype.
import { DCLogic } from '~/utils/dc-logic.js'

export default class Component extends DCLogic {
  dict() {
    if (!this._dict) this._dict = {"site": {"en": {"meta": {"title": "Veritas Polyclinic Dubai | Implantology, Aesthetic Dentistry & Medical Aesthetics", "description": "Veritas Polyclinic Dubai — advanced implantology, aesthetic dentistry, medical aesthetics and cosmetic treatments, planned around your face, your features and your goals."}, "lang": {"switchLabel": "العربية", "switchLang": "ar", "switchAria": "Switch to Arabic"}, "clinic": {"name": "Veritas Polyclinic", "brandLine": "Veritas Polyclinic · Dubai", "doctorName": "Dr. Rawa Taher", "doctorRole": "Founder", "hours": "[DAYS · HOURS]", "address": "Jumeirah Road, Umm Suqeim Street, next to McDonald’s, opposite Mursa Arab, Dubai, UAE", "addressShort": "Jumeirah Road, Umm Suqeim Street", "landmark": "Next to McDonald’s, opposite Mursa Arab", "city": "Dubai, UAE", "parking": "[PARKING INFO]"}, "nav": {"home": "Home", "about": "About us", "treatments": "Treatments", "approach": "Our approach", "contact": "Contact", "location": "Location"}, "header": {"homeAria": "Veritas Polyclinic — home", "bookVisit": "Book a visit", "menu": "Menu", "close": "Close", "menuAria": "Site menu", "navAria": "Primary"}, "hero": {"eyebrow": "Implantology & aesthetics · Dubai", "title": {"before": "The art of", "script": "natural", "after": "beauty"}, "lede": "Advanced implantology, aesthetic dentistry, medical aesthetics and cosmetic treatments — planned around your face, your features and your goals.", "viewTreatments": "View treatments", "photoAlt": "Woman with clear, glowing skin in profile against a soft sage-green wall", "servicesAria": "Services", "marquee": ["Advanced implantology", "Aesthetic dentistry", "Medical aesthetics", "Cosmetic treatments", "Smile design", "Porcelain veneers"]}, "about": {"eyebrow": "About us", "title": {"before": "Trusted & professional in", "script": "aesthetic care", "after": ""}, "p1": "Welcome to Veritas Polyclinic – your trusted partner for advanced implantology, aesthetic dentistry, medical aesthetics and cosmetic treatments in Dubai. We offer a personal and innovative approach in which the well-being of every patient is central, in a modern clinic designed with your comfort in mind.", "p2": "Whether you are looking for dental implants, a smile makeover or cosmetic treatments for your face and skin, our specialists work together under one roof. We combine the latest technologies with a personal touch to deliver natural-looking results and the care you deserve.", "doctorAlt": "{name}, founder of Veritas Polyclinic", "galleryAria": "Inside the clinic", "showPhoto": "Show photo: {alt}", "gallery": ["Treatment room with a sage-green dental chair and garden view", "Reception desk with warm lighting and fresh flowers", "Patient lounge with sofas and armchairs"]}, "treatments": {"eyebrow": "Treatments", "title": {"before": "What can we do", "script": "for you?", "after": ""}, "items": [{"title": "Aesthetic dentistry", "alt": "Smiling patient during a dental check-up"}, {"title": "Medical aesthetics", "alt": "Practitioner in gloves giving a lip filler treatment"}, {"title": "Cosmetic treatments", "alt": "Relaxed client receiving a facial skin treatment with a hydro-facial device"}, {"title": "Skin rejuvenation", "alt": "Client receiving a microneedling skin treatment"}, {"title": "Invisible braces", "alt": "Close-up of a clear aligner being fitted over front teeth"}, {"title": "Surgery", "alt": "Dental surgeon and assistant in sterile gowns treating a patient"}]}, "approach": {"eyebrow": "Our approach", "title": {"before": "Four steps,", "script": "never rushed", "after": ""}, "steps": [{"title": "Listen", "body": "A relaxed consultation about what you would like to change, with a thorough assessment of your teeth, face and skin."}, {"title": "Design", "body": "Photos, scans and digital previews, with clear options and costs agreed before anything begins."}, {"title": "Treat", "body": "Precise, minimally invasive treatment that respects your natural features, at a pace that feels comfortable."}, {"title": "Aftercare", "body": "Review visits, a personal care plan and simple at-home guidance so your results last."}]}, "booking": {"eyebrow": "Book a visit", "title": {"before": "Book in", "script": "three", "after": "steps"}, "cta": "Start booking", "stepLabel": "No.0{n}", "steps": [{"title": "Choose a department", "body": "Implantology, aesthetic dentistry, medical aesthetics or cosmetic treatments."}, {"title": "Pick your doctor & time", "body": "Live available dates and slots for each doctor."}, {"title": "Confirmed by SMS or WhatsApp", "body": "Pay at reception when you arrive."}]}, "faq": {"eyebrow": "Questions", "titleLine1": "Good", "title": {"before": "to", "script": "know", "after": ""}, "items": [{"q": "Will my results look natural?", "a": "Every treatment is planned around your face and features, and discussed or previewed with you before anything begins."}, {"q": "Are dental implants a long-term solution?", "a": "Implants are designed to last. With good oral hygiene and regular check-ups they can serve you for many years — your specialist will explain what to expect in your case."}, {"q": "Are the treatments painful?", "a": "Dental procedures are carried out under local anaesthetic, and numbing options are used for aesthetic treatments where needed. Most patients report only mild, short-lived discomfort."}, {"q": "Do I need a consultation first?", "a": "Yes. Every treatment starts with a consultation to assess your needs, discuss options and agree a plan and cost."}, {"q": "How do I pay?", "a": "Payment is made at reception on the day of your visit. [INSURANCE / INSTALMENT OPTIONS]."}]}, "contact": {"eyebrow": "Contact", "title": {"before": "Let's", "script": "talk", "after": ""}, "phone": "Phone", "email": "Email", "hours": "Hours", "callClinic": "Call the clinic", "callbackTitle": "Request a call back", "fullName": "Full name", "namePlaceholder": "Your name", "mobile": "Mobile number", "bestTime": "Best time to call", "times": {"morning": {"label": "Morning", "phrase": "in the morning"}, "afternoon": {"label": "Afternoon", "phrase": "in the afternoon"}, "evening": {"label": "Evening", "phrase": "in the evening"}}, "message": "Message (optional)", "messagePlaceholder": "e.g. I'd like a consultation about implants or skin treatments", "consentBefore": "I agree to be contacted and to the clinic's", "privacy": "privacy policy", "consentAfter": ".", "submit": "Request a call back", "thanks": "Thank you, {name}.", "willCall": "We'll call you on {mobile} {time}.", "another": "Send another request", "errors": {"name": "Enter your full name so we know who to ask for.", "mobile": "Enter a valid UAE mobile number, e.g. 050 123 4567 or +971 50 123 4567.", "consent": "Tick the box so we can contact you."}}, "location": {"eyebrow": "Location", "title": {"before": "Find the", "script": "studio", "after": ""}, "directions": "Get directions", "mapTag": "Google map embed", "address": "Address", "parking": "Parking:"}, "footer": {"visit": "Visit us", "pages": "Pages", "contact": "Contact", "appointments": "Appointments", "navAria": "Footer", "copyright": "Veritas Polyclinic Dubai", "privacy": "Privacy policy", "terms": "Terms"}}, "ar": {"meta": {"title": "عيادة فيريتاس دبي | زراعة الأسنان وتجميل الأسنان والطب التجميلي", "description": "عيادة فيريتاس في دبي — زراعة الأسنان المتقدمة وطب الأسنان التجميلي والطب التجميلي والعلاجات التجميلية، نخطط لها وفق ملامح وجهك وأهدافك."}, "lang": {"switchLabel": "English", "switchLang": "en", "switchAria": "التبديل إلى الإنجليزية"}, "clinic": {"name": "عيادة فيريتاس", "brandLine": "عيادة فيريتاس · دبي", "doctorName": "د. روا طاهر", "doctorRole": "المؤسس", "hours": "[الأيام · الساعات]", "address": "شارع جميرا، شارع أم سقيم، بجوار ماكدونالدز، مقابل مرسى العرب، دبي، الإمارات العربية المتحدة", "addressShort": "شارع جميرا، شارع أم سقيم", "landmark": "بجوار ماكدونالدز، مقابل مرسى العرب", "city": "دبي، الإمارات العربية المتحدة", "parking": "[معلومات المواقف]"}, "nav": {"home": "الرئيسية", "about": "من نحن", "treatments": "العلاجات", "approach": "نهجنا", "contact": "تواصل معنا", "location": "الموقع"}, "header": {"homeAria": "عيادة فيريتاس — الصفحة الرئيسية", "bookVisit": "احجز موعدًا", "menu": "القائمة", "close": "إغلاق", "menuAria": "قائمة الموقع", "navAria": "التنقل الرئيسي"}, "hero": {"eyebrow": "زراعة الأسنان والتجميل · دبي", "title": {"before": "فنّ الجمال", "script": "الطبيعي", "after": ""}, "lede": "زراعة الأسنان المتقدمة وطب الأسنان التجميلي والطب التجميلي والعلاجات التجميلية — نخطط لها وفق ملامح وجهك وأهدافك.", "viewTreatments": "تصفّح العلاجات", "photoAlt": "امرأة ببشرة صافية ومشرقة في وضعية جانبية أمام جدار بلون أخضر هادئ", "servicesAria": "خدماتنا", "marquee": ["زراعة الأسنان المتقدمة", "طب الأسنان التجميلي", "الطب التجميلي", "العلاجات التجميلية", "تصميم الابتسامة", "قشور البورسلين"]}, "about": {"eyebrow": "من نحن", "title": {"before": "ثقة واحترافية في", "script": "الرعاية التجميلية", "after": ""}, "p1": "مرحبًا بكم في عيادة فيريتاس – شريككم الموثوق في زراعة الأسنان المتقدمة وطب الأسنان التجميلي والطب التجميلي والعلاجات التجميلية في دبي. نقدّم نهجًا شخصيًا ومبتكرًا تكون فيه سلامة كل مريض في المقام الأول، في عيادة حديثة صُمّمت لراحتكم.", "p2": "سواء كنتم تبحثون عن زراعة الأسنان أو تجميل الابتسامة أو علاجات تجميلية للوجه والبشرة، يعمل أخصائيونا معًا تحت سقف واحد. نجمع بين أحدث التقنيات واللمسة الشخصية لنقدّم نتائج طبيعية المظهر والرعاية التي تستحقونها.", "doctorAlt": "{name}، مؤسس عيادة فيريتاس", "galleryAria": "داخل العيادة", "showPhoto": "عرض الصورة: {alt}", "gallery": ["غرفة علاج بكرسي أسنان بلون أخضر هادئ وإطلالة على الحديقة", "مكتب الاستقبال بإضاءة دافئة وزهور طبيعية", "صالة انتظار المرضى بأرائك ومقاعد مريحة"]}, "treatments": {"eyebrow": "العلاجات", "title": {"before": "كيف يمكننا", "script": "مساعدتك؟", "after": ""}, "items": [{"title": "طب الأسنان التجميلي", "alt": "مريضة مبتسمة أثناء فحص الأسنان"}, {"title": "الطب التجميلي", "alt": "أخصائية ترتدي قفازات تجري علاج تعبئة الشفاه"}, {"title": "العلاجات التجميلية", "alt": "عميلة مسترخية تتلقى علاجًا لبشرة الوجه بجهاز تنظيف البشرة"}, {"title": "تجديد البشرة", "alt": "عميلة تتلقى علاج الوخز بالإبر الدقيقة للبشرة"}, {"title": "التقويم الشفاف", "alt": "صورة مقرّبة لتقويم شفاف يُثبَّت على الأسنان الأمامية"}, {"title": "الجراحة", "alt": "جرّاح أسنان ومساعدته بملابس معقّمة يعالجان مريضًا"}]}, "approach": {"eyebrow": "نهجنا", "title": {"before": "أربع خطوات،", "script": "دون استعجال", "after": ""}, "steps": [{"title": "نستمع", "body": "استشارة مريحة نتحدث فيها عمّا تودّ تغييره، مع تقييم شامل لأسنانك ووجهك وبشرتك."}, {"title": "نصمّم", "body": "صور ومسح رقمي ومعاينات رقمية، مع خيارات وتكاليف واضحة نتفق عليها قبل البدء بأي شيء."}, {"title": "نعالج", "body": "علاج دقيق وبأقل تدخّل ممكن يحترم ملامحك الطبيعية، وبوتيرة تشعر معها بالراحة."}, {"title": "نتابع", "body": "زيارات مراجعة وخطة رعاية شخصية وإرشادات منزلية بسيطة لتدوم نتائجك."}]}, "booking": {"eyebrow": "احجز موعدًا", "title": {"before": "احجز في", "script": "ثلاث", "after": "خطوات"}, "cta": "ابدأ الحجز", "stepLabel": "الخطوة {n}", "steps": [{"title": "اختر القسم", "body": "زراعة الأسنان أو طب الأسنان التجميلي أو الطب التجميلي أو العلاجات التجميلية."}, {"title": "اختر طبيبك والموعد", "body": "مواعيد وأوقات متاحة مباشرةً لكل طبيب."}, {"title": "تأكيد عبر الرسائل النصية أو واتساب", "body": "الدفع في الاستقبال عند وصولك."}]}, "faq": {"eyebrow": "أسئلة شائعة", "titleLine1": "معلومات", "title": {"before": "", "script": "تهمّك", "after": ""}, "items": [{"q": "هل ستبدو النتائج طبيعية؟", "a": "نخطط لكل علاج وفق ملامح وجهك، ونناقشه معك أو نعرض عليك معاينة قبل البدء بأي شيء."}, {"q": "هل زراعة الأسنان حلّ طويل الأمد؟", "a": "صُمّمت زراعة الأسنان لتدوم. ومع العناية الجيدة بنظافة الفم والفحوص المنتظمة يمكن أن تخدمك لسنوات طويلة — وسيشرح لك الأخصائي ما يمكن توقعه في حالتك."}, {"q": "هل العلاجات مؤلمة؟", "a": "تُجرى إجراءات الأسنان تحت تخدير موضعي، وتُستخدم وسائل التخدير الموضعي للعلاجات التجميلية عند الحاجة. ولا يشعر معظم المرضى إلا بانزعاج خفيف ومؤقت."}, {"q": "هل أحتاج إلى استشارة أولًا؟", "a": "نعم. يبدأ كل علاج باستشارة لتقييم احتياجاتك ومناقشة الخيارات والاتفاق على الخطة والتكلفة."}, {"q": "كيف أدفع؟", "a": "يتم الدفع في الاستقبال يوم زيارتك. [خيارات التأمين / التقسيط]."}]}, "contact": {"eyebrow": "تواصل معنا", "title": {"before": "", "script": "لنتحدّث", "after": ""}, "phone": "الهاتف", "email": "البريد الإلكتروني", "hours": "ساعات العمل", "callClinic": "اتصل بالعيادة", "callbackTitle": "اطلب معاودة الاتصال", "fullName": "الاسم الكامل", "namePlaceholder": "اسمك", "mobile": "رقم الجوال", "bestTime": "أفضل وقت للاتصال", "times": {"morning": {"label": "صباحًا", "phrase": "في الصباح"}, "afternoon": {"label": "بعد الظهر", "phrase": "بعد الظهر"}, "evening": {"label": "مساءً", "phrase": "في المساء"}}, "message": "رسالة (اختياري)", "messagePlaceholder": "مثال: أرغب في استشارة حول زراعة الأسنان أو علاجات البشرة", "consentBefore": "أوافق على التواصل معي وعلى", "privacy": "سياسة الخصوصية", "consentAfter": " الخاصة بالعيادة.", "submit": "اطلب معاودة الاتصال", "thanks": "شكرًا لك، {name}.", "willCall": "سنتصل بك على الرقم {mobile} {time}.", "another": "إرسال طلب آخر", "errors": {"name": "أدخل اسمك الكامل لنعرف بمن نتصل.", "mobile": "أدخل رقم جوال إماراتي صحيح، مثل ‎050 123 4567‎ أو ‎+971 50 123 4567‎.", "consent": "يرجى تحديد المربع لنتمكن من التواصل معك."}}, "location": {"eyebrow": "الموقع", "title": {"before": "اعثر على", "script": "عيادتنا", "after": ""}, "directions": "احصل على الاتجاهات", "mapTag": "خريطة جوجل", "address": "العنوان", "parking": "المواقف:"}, "footer": {"visit": "زورونا", "pages": "الصفحات", "contact": "تواصل", "appointments": "المواعيد", "navAria": "روابط التذييل", "copyright": "عيادة فيريتاس دبي", "privacy": "سياسة الخصوصية", "terms": "الشروط والأحكام"}}}, "page": {"en": {"hero": {"eyebrow": "Book a visit · Veritas Polyclinic Dubai", "title": {"before": "Choose your", "script": "doctor", "after": ""}, "lede": "Five specialists under one roof. Pick the doctor who fits your treatment, choose a time that suits you and pay at reception when you arrive.", "steps": ["Choose a doctor", "Pick a date & time", "Confirmed by SMS or WhatsApp"]}, "list": {"eyebrow": "Our doctors", "title": {"before": "Meet the", "script": "specialists", "after": ""}, "bookNow": "Book now", "photoSoon": "Photo coming soon", "note": "Not sure who to see? Request a call back on the home page and our team will match you with the right specialist.", "services": "Services", "duration": "30 min"}, "doctors": [{"name": "Dr. Rawa Taher", "title": "Founder · Implantologist", "spec": "Advanced dental implants, full-mouth rehabilitation and oral surgery.", "services": ["Single Tooth Implant", "Full Mouth Dental Implants", "All-on-4 Dental Implants"]}, {"name": "[Doctor name]", "title": "Aesthetic dentist", "spec": "Smile design, porcelain veneers, composite veneers and professional whitening.", "services": ["Porcelain Veneers", "Composite Veneers", "Smile Makeover"]}, {"name": "[Doctor name]", "title": "Orthodontist", "spec": "Invisible braces and clear aligners for adults and teens.", "services": ["Clear Aligners", "Digital Smile Design", "Teeth Whitening"]}, {"name": "[Doctor name]", "title": "Aesthetic physician", "spec": "Medical aesthetics: injectables, fillers and skin boosters.", "services": ["Botox", "Dermal Fillers", "Lip Fillers"]}, {"name": "[Doctor name]", "title": "Dermatologist", "spec": "Skin boosters, microneedling and pigmentation treatment.", "services": ["Microneedling", "HydraFacial", "Chemical Peels"]}], "dialog": {"eyebrow": "Book a visit", "date": "Choose a date", "time": "Available times", "confirm": "Confirm booking", "pay": "Payment is made at reception on the day of your visit.", "doneTitle": "Booking confirmed", "done": "Thank you, {name}. Your 30-minute appointment for {service} with {doctor} on {date} at {time} is booked.", "doneButton": "Done", "errors": {"slot": "Choose a date and a time.", "service": "Choose a treatment."}, "service": "Choose a treatment", "duration": "30 min", "slotNote": "Each appointment is 30 minutes.", "waSending": "Sending WhatsApp confirmation to {mobile}…", "waSent": "WhatsApp confirmation sent to {mobile}", "waFrom": "Veritas Polyclinic", "waBusiness": "Business account", "waMsg": "Hello {name}, your appointment at Veritas Polyclinic is confirmed ✅\n\nDoctor: {doctor}\nService: {service} (30 min)\nDate: {date}\nTime: {time}\nAddress: Jumeirah Road, Umm Suqeim Street, next to McDonald’s, opposite Mursa Arab\n\nPlease arrive 10 minutes early. Payment is made at reception.\nTo reschedule, call [CLINIC PHONE]."}}, "ar": {"hero": {"eyebrow": "احجز موعدًا · عيادة فيريتاس دبي", "title": {"before": "اختر", "script": "طبيبك", "after": ""}, "lede": "خمسة أخصائيين تحت سقف واحد. اختر الطبيب المناسب لعلاجك، وحدد الوقت الذي يناسبك، وادفع في الاستقبال عند وصولك.", "steps": ["اختر الطبيب", "اختر التاريخ والوقت", "تأكيد عبر الرسائل النصية أو واتساب"]}, "list": {"eyebrow": "أطباؤنا", "title": {"before": "تعرّف على", "script": "أخصائيينا", "after": ""}, "bookNow": "احجز الآن", "photoSoon": "الصورة قريبًا", "note": "لست متأكدًا من الطبيب المناسب؟ اطلب معاودة الاتصال من الصفحة الرئيسية وسيرشدك فريقنا إلى الأخصائي المناسب.", "services": "الخدمات", "duration": "30 دقيقة"}, "doctors": [{"name": "د. روا طاهر", "title": "المؤسس · أخصائي زراعة الأسنان", "spec": "زراعة الأسنان المتقدمة وإعادة تأهيل الفم بالكامل وجراحة الفم.", "services": ["زراعة سن واحد", "زراعة الأسنان للفم بالكامل", "زراعة الأسنان بتقنية All-on-4"]}, {"name": "[اسم الطبيب]", "title": "طبيب أسنان تجميلي", "spec": "تصميم الابتسامة وقشور البورسلين وقشور الكومبوزيت والتبييض.", "services": ["قشور البورسلين", "قشور الكومبوزيت", "تجميل الابتسامة"]}, {"name": "[اسم الطبيب]", "title": "أخصائي تقويم الأسنان", "spec": "التقويم الشفاف والمصففات الشفافة للبالغين والمراهقين.", "services": ["التقويم الشفاف", "تصميم الابتسامة الرقمي", "تبييض الأسنان"]}, {"name": "[اسم الطبيب]", "title": "طبيب تجميل", "spec": "الطب التجميلي: الحقن والفيلر ومعززات البشرة.", "services": ["البوتوكس", "الفيلر", "فيلر الشفاه"]}, {"name": "[اسم الطبيب]", "title": "طبيب جلدية", "spec": "معززات البشرة والوخز بالإبر الدقيقة وعلاج التصبغات.", "services": ["الوخز بالإبر الدقيقة", "هيدرافيشل", "التقشير الكيميائي"]}], "dialog": {"eyebrow": "احجز موعدًا", "date": "اختر التاريخ", "time": "الأوقات المتاحة", "confirm": "تأكيد الحجز", "pay": "يتم الدفع في الاستقبال يوم زيارتك.", "doneTitle": "تم تأكيد الحجز", "done": "شكرًا لك، {name}. تم حجز موعدك ({service} – 30 دقيقة) مع {doctor} يوم {date} الساعة {time}.", "doneButton": "تم", "errors": {"slot": "اختر التاريخ والوقت.", "service": "اختر العلاج."}, "service": "اختر العلاج", "duration": "30 دقيقة", "slotNote": "مدة كل موعد 30 دقيقة.", "waSending": "جارٍ إرسال تأكيد واتساب إلى {mobile}…", "waSent": "تم إرسال تأكيد واتساب إلى {mobile}", "waFrom": "عيادة فيريتاس", "waBusiness": "حساب أعمال", "waMsg": "مرحبًا {name}، تم تأكيد موعدك في عيادة فيريتاس ✅\n\nالطبيب: {doctor}\nالخدمة: {service} (30 دقيقة)\nالتاريخ: {date}\nالوقت: {time}\nالعنوان: شارع جميرا، شارع أم سقيم، بجوار ماكدونالدز، مقابل مرسى العرب\n\nيرجى الحضور قبل الموعد بـ 10 دقائق. يتم الدفع في الاستقبال.\nلإعادة الجدولة، اتصل على [هاتف العيادة]."}}}};
    return this._dict;
  }

  componentDidUpdate() { try { const sl = document.querySelector('.od-select select'); const v = (this.state && this.state.otDept) || 'all'; if (sl && sl.value !== v) sl.value = v; } catch (e) {} }

  componentDidMount() {
    this._onScroll = () => {
      const s = (window.scrollY || 0) > 40;
      if (s !== !!(this.state && this.state.scrolled)) this.setState({ scrolled: s });
    };
    window.addEventListener('scroll', this._onScroll, { passive: true });
    this._onDocDown = (e) => {
      const st = this.state || {};
      if (!st.ddOpen && !st.mOpen) return;
      const t = e.target;
      if (t && t.closest && t.closest('.hdr-nav, .hdr-mega, .hdr-mnav, .hdr-mtoggle, .hdr-dd')) return;
      this.setState({ ddOpen: false, mOpen: false });
    };
    this._onKey = (e) => { if (e.key === 'Escape') { const st = this.state || {}; if (st.ddOpen || st.mOpen) this.setState({ ddOpen: false, mOpen: false }); } };
    document.addEventListener('pointerdown', this._onDocDown, true);
    document.addEventListener('keydown', this._onKey);
    // Arriving from a doctor profile (#book-N) opens that doctor's booking straight away
    let n = null;
    try { const m = /book-(\d+)/.exec(window.location.hash || ''); if (m) n = +m[1]; } catch (e) {}
    if (n === null) { try { const v = window.sessionStorage.getItem('veritasBook'); if (v !== null && v !== '') n = +v; window.sessionStorage.removeItem('veritasBook'); } catch (e) {} }
    if (n !== null && n >= 0 && n < 5) { this._bk = { name: '', mobile: '' }; this.setState({ sel: n, svc: null, date: null, time: null, calOff: 0, done: false, bkErr: {} }); }
  }

  componentWillUnmount() {
    clearTimeout(this._waTimer);
    window.removeEventListener('scroll', this._onScroll);
    document.removeEventListener('pointerdown', this._onDocDown, true);
    document.removeEventListener('keydown', this._onKey);
  }

  _fmt(s, vars) {
    return String(s).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
  }

  renderVals() {
    const st = this.state || {};
    const lang = st.lang || this.props.language || 'en';
    const all = this.dict();
    const t = all.site[lang];
    const hdBase = '/';
    const hdTxt = lang === 'ar'
      ? { clinicLbl: 'العيادة:', waLbl: 'واتساب:', area: 'جميرا، دبي', hours: '[ساعات العمل]', home: 'الرئيسية', treat: 'علاجاتنا', allTreat: 'عرض كل العلاجات', docs: 'أطباؤنا', about: 'من نحن', contact: 'تواصل معنا', imp: 'زراعة الأسنان', aes: 'طب الأسنان التجميلي', med: 'الطب التجميلي', book: 'احجز استشارة', licK: 'ترخيص هيئة الصحة بدبي', licV: '[رقم ترخيص المنشأة]', bk: { title: 'احجز استشارة', lede: 'اترك بياناتك وسيتواصل معك فريقنا لتحديد موعد زيارتك.', name: 'الاسم الكامل', namePh: 'اسمك الكامل', email: 'البريد الإلكتروني', phone: 'الهاتف', treatPh: 'اختر العلاج', mobile: 'رقم الجوال', time: 'أفضل وقت للاتصال', t0: 'صباحًا', t1: 'بعد الظهر', t2: 'مساءً', treat: 'العلاج المطلوب', o0: 'لست متأكدًا بعد', o1: 'زراعة الأسنان المتقدمة', o2: 'طب الأسنان التجميلي', o3: 'الطب التجميلي', msg: 'رسالة (اختياري)', msgPh: 'أخبرنا باختصار بما تود مناقشته', consent: 'أوافق على أن تتواصل معي العيادة.', submit: 'اطلب الاستشارة', close: 'إغلاق', err: 'يرجى إدخال اسمك الكامل وبريد إلكتروني صحيح ورقم هاتفك، والموافقة على التواصل.', doneTitle: 'شكرًا لك', doneMsg: 'استلمنا طلبك وسيتصل بك فريقنا قريبًا.', again: 'إرسال طلب آخر' }, m: { imp: { t: 'زراعة الأسنان المتقدمة', i0: 'زراعة سن واحد', i1: 'زراعة عدة أسنان', i2: 'حلول الفك الكامل' , L: ["زراعة الأسنان", "زراعة سن واحد", "زراعة الأسنان للفم بالكامل", "زراعة الأسنان بتقنية All-on-4", "زراعة الأسنان بتقنية All-on-6", "زراعة الأسنان في نفس اليوم", "ترقيع العظم", "رفع الجيب الأنفي", "أطقم الأسنان المثبتة على الزرعات", "زرعات الأسنان المصغّرة", "جراحة الزراعة الموجّهة", "مراجعة الزرعات وإصلاحها"] }, aes: { t: 'طب الأسنان التجميلي', i0: 'القشور التجميلية (الفينير)', i1: 'تبييض الأسنان', i2: 'التقويم الشفاف' , L: ["قشور البورسلين", "قشور الكومبوزيت", "تبييض الأسنان", "تجميل الابتسامة", "تصميم الابتسامة الرقمي", "التقويم الشفاف", "علاج الابتسامة اللثوية", "تيجان الأسنان", "الحشوات بلون الأسنان"] }, med: { t: 'الطب التجميلي', i0: 'حقن مكافحة التجاعيد', i1: 'الفيلر', i2: 'معززات البشرة' , L: ["البوتوكس", "الفيلر", "فيلر الشفاه", "معززات البشرة", "علاج الوجه بالبلازما (PRP)", "التقشير الكيميائي", "الوخز بالإبر الدقيقة", "هيدرافيشل", "علاج حب الشباب", "علاج التصبّغات"] } } }
      : { clinicLbl: 'Clinic:', waLbl: 'WhatsApp:', area: 'Jumeirah, Dubai', hours: '[Opening hours]', home: 'Home', treat: 'Our Treatment', allTreat: 'View all treatments', docs: 'Our Doctors', about: 'About Us', contact: 'Contact', imp: 'Implantology', aes: 'Aesthetic dentistry', med: 'Medical aesthetics', book: 'Book a Consultation', licK: 'DHA licence', licV: '[Facility licence no.]', bk: { title: 'Book a consultation', lede: 'Leave your details and our team will call you back to arrange your visit.', name: 'Full name', namePh: 'Your full name', email: 'Email', phone: 'Phone', treatPh: 'Choose a treatment', mobile: 'Mobile number', time: 'Best time to call', t0: 'Morning', t1: 'Afternoon', t2: 'Evening', treat: 'Treatment of interest', o0: 'Not sure yet', o1: 'Advanced Implantology', o2: 'Aesthetic Dentistry', o3: 'Medical Aesthetics', msg: 'Message (optional)', msgPh: 'Tell us briefly what you would like to discuss', consent: 'I agree to be contacted by the clinic.', submit: 'Request consultation', close: 'Close', err: 'Please add your full name, a valid email and phone number, and tick the box to agree to be contacted.', doneTitle: 'Thank you', doneMsg: 'We have received your request. Our team will call you shortly.', again: 'Send another request' }, m: { imp: { t: 'Advanced Implantology', i0: 'Single implants', i1: 'Multiple implants', i2: 'Full-arch options' , L: ["Dental Implants", "Single Tooth Implant", "Full Mouth Dental Implants", "All-on-4 Dental Implants", "All-on-6 Dental Implants", "Same-Day Dental Implants", "Bone Grafting", "Sinus Lift", "Implant-Supported Dentures", "Mini Dental Implants", "Guided Implant Surgery", "Implant Revision and Repair"] }, aes: { t: 'Aesthetic Dentistry', i0: 'Veneers', i1: 'Teeth whitening', i2: 'Clear aligners' , L: ["Porcelain Veneers", "Composite Veneers", "Teeth Whitening", "Smile Makeover", "Digital Smile Design", "Clear Aligners", "Gummy Smile Treatment", "Dental Crowns", "Tooth-Coloured Fillings"] }, med: { t: 'Medical Aesthetics', i0: 'Anti-wrinkle injections', i1: 'Dermal fillers', i2: 'Skin boosters' , L: ["Botox", "Dermal Fillers", "Lip Fillers", "Skin Boosters", "PRP Facial", "Chemical Peels", "Microneedling", "HydraFacial", "Acne Treatment", "Pigmentation Treatment"] } } };
    const hdAct = st.navActive || 'treat';
    const hd = Object.assign({ login: lang === 'ar' ? 'تسجيل الدخول' : 'Log in' }, {}, hdTxt, {
      hHome: hdBase || '#top', hTreat: hdBase + '#treatments', hAbout: '/about', hContact: '/contact',
      cHome: hdAct === 'home' ? 'is-active' : '', cTreat: hdAct === 'treat' ? 'is-active' : '', cDocs: hdAct === 'docs' ? 'is-active' : '', cAbout: hdAct === 'about' ? 'is-active' : '', cContact: hdAct === 'contact' ? 'is-active' : '',
      ddCls: st.ddOpen ? 'is-open' : '', scrimCls: (st.ddOpen || st.mOpen) ? 'is-open' : '', mCls: st.mOpen ? 'is-open' : '', mExp: st.mOpen ? 'true' : 'false', mLabel: st.mOpen ? t.header.close : t.header.menu, mTCls: st.mT ? 'is-open' : '', mTExp: st.mT ? 'true' : 'false', mImpCls: st.mSub === 'imp' ? 'is-open' : '', mImpExp: st.mSub === 'imp' ? 'true' : 'false', mAesCls: st.mSub === 'aes' ? 'is-open' : '', mAesExp: st.mSub === 'aes' ? 'true' : 'false', mMedCls: st.mSub === 'med' ? 'is-open' : '', mMedExp: st.mSub === 'med' ? 'true' : 'false', bkCls: st.bkOpen ? 'is-open' : '', bkForm: !st.bkSent, bkSent: !!st.bkSent, bkErr: !!st.bkErr, ddExp: st.ddOpen ? 'true' : 'false', cImp: '', cAes: '', cMed: ''
    });
    hd.aesL = ((hd.m && hd.m.aes && hd.m.aes.L) || []).map((l, i) => ({ l: l, h: i === 0 ? '/porcelain-veneers' : (i === 2 ? '/teeth-whitening' : (i === 5 ? '/clear-aligners' : '/aesthetic-dentistry' + '#included')) }));
    hd.medL = ((hd.m && hd.m.med && hd.m.med.L) || []).map((l, i) => ({ l: l, h: i === 0 ? '/botox' : (i === 1 ? '/dermal-fillers' : (i === 3 ? '/skin-boosters' : '/medical-aesthetics' + '#included')) }));
    hd.impL = ((hd.m && hd.m.imp && hd.m.imp.L) || []).map((l, i) => ({ l: l, h: i === 0 ? '/dental-implants' : (i === 2 ? '/full-mouth-dental-implants' : (i === 5 ? '/same-day-dental-implants' : '/advanced-implantology' + '#included')) }));
    ['impL','aesL','medL'].forEach((k) => { hd[k] = (hd[k] || []).filter((x) => x.h.indexOf('#included') < 0); });
    const d = all.page[lang];
    const menuOpen = typeof st.menuOpen === 'boolean' ? st.menuOpen : !!this.props.showMenuOpen;
    const locale = lang === 'ar' ? 'ar-AE' : 'en-GB';

    const keys = ['home', 'about', 'treatments', 'approach', 'contact', 'location'];
    const navItems = keys.map((k, i) => ({ href: '/', label: t.nav[k], num: '0' + (i + 1) }));

    const heroSteps = d.hero.steps.map((x, i) => ({ num: '0' + (i + 1), text: x }));

    const photos = ['/assets/images/doctor-rawa-taher-portrait-v2.webp', '/assets/images/doctor-aesthetic-dentist-portrait-v2.webp', '/assets/images/doctor-orthodontist-portrait-v2.webp', '/assets/images/doctor-aesthetic-physician-portrait-v2.webp', '/assets/images/doctor-dermatologist-portrait-v2.webp'];
    const previewDoc = this.props.previewBooking ? 0 : null;
    const selIdx = typeof st.sel === 'number' ? st.sel : previewDoc;
    const doctors = d.doctors.map((doc, i) => ({
      name: doc.name, title: doc.title, spec: doc.spec,
      services: doc.services.map((x) => ({ label: x })),
      photo: photos[i], hasPhoto: !!photos[i], noPhoto: !photos[i],
      photoCls: photos[i] ? '' : 'is-empty', maskId: 'dmask-' + i,
      profileHref: '/doctors/profile' + '#doc-' + i,
      profileLabel: lang === 'ar' ? 'عرض الملف' : 'View profile',
      toProfile: () => { try { window.sessionStorage.setItem('veritasDoc', String(i)); } catch (e) {} },
      book: () => {
        this._bk = { name: '', mobile: '' };
        this.setState({ sel: i, svc: null, date: null, time: null, calOff: 0, done: false, bkErr: {} });
      }
    }));
    // ---------- Our treatments listing ----------
    const AR = lang === 'ar';
    const L = AR ? 'ar' : 'en';
    const TRT = [{"k": "imp", "href": "/advanced-implantology", "img": "/assets/images/scene-implant-suite.webp", "pos": "center", "en": {"name": "Advanced implantology", "lede": "Guided implant surgery and full-mouth rehabilitation, planned on 3D scans for precision, comfort and results that last."}, "ar": {"name": "زراعة الأسنان المتقدمة", "lede": "جراحة زراعة موجّهة وإعادة تأهيل كامل للفم، مخطط لها بالأشعة ثلاثية الأبعاد لدقة وراحة ونتائج تدوم."}, "items": [{"img": "/assets/images/treatment-implantology.webp", "pos": "40% 45%", "en": ["Dental Implants", "A titanium implant that replaces the root of a missing tooth and supports a crown, bridge or denture."], "ar": ["زراعة الأسنان", "زرعة من التيتانيوم تحلّ محل جذر السن المفقود وتدعم تاجًا أو جسرًا أو طقمًا."], "tag": {"en": ["Implants", "Tooth replacement"], "ar": ["الزراعة", "تعويض الأسنان"]}}, {"img": "/assets/images/treatment-surgery.webp", "pos": "center 25%", "en": ["Single Tooth Implant", "One implant and a matching crown to replace a single missing tooth, without changing the teeth beside it."], "ar": ["زراعة سن واحد", "زرعة واحدة وتاج مطابق لتعويض سن مفقود دون المساس بالأسنان المجاورة."], "tag": {"en": ["Implants", "Single tooth"], "ar": ["الزراعة", "سن واحد"]}}, {"img": "/assets/images/clinic-implant-room-3d.webp", "pos": "center", "en": ["Full Mouth Dental Implants", "A fixed set of teeth on implants for patients missing most or all of their teeth."], "ar": ["زراعة الأسنان للفم بالكامل", "طقم أسنان ثابت على زرعات للمرضى الذين فقدوا معظم أسنانهم أو جميعها."], "tag": {"en": ["Implants", "Full arch"], "ar": ["الزراعة", "فك كامل"]}}, {"img": "/assets/images/clinic-lounge-arch-3d.webp", "pos": "center", "en": ["All-on-4 Dental Implants", "A full arch of fixed teeth supported by four implants. Your dentist checks bone levels first."], "ar": ["زراعة الأسنان بتقنية All-on-4", "فك كامل من الأسنان الثابتة مدعوم بأربع زرعات، بعد أن يتحقق الطبيب من مستوى العظم."], "tag": {"en": ["Implants", "Full arch"], "ar": ["الزراعة", "فك كامل"]}}, {"img": "/assets/images/treatment-implantology.webp", "pos": "40% 45%", "en": ["All-on-6 Dental Implants", "A full arch of fixed teeth supported by six implants, for extra support where bone allows."], "ar": ["زراعة الأسنان بتقنية All-on-6", "فك كامل من الأسنان الثابتة مدعوم بست زرعات لدعم إضافي حين يسمح العظم بذلك."], "tag": {"en": ["Implants", "Full arch"], "ar": ["الزراعة", "فك كامل"]}}, {"img": "/assets/images/treatment-surgery.webp", "pos": "center 25%", "en": ["Same-Day Dental Implants", "Implant placement with temporary teeth fitted on the same day, when your bone and gums are suitable."], "ar": ["زراعة الأسنان في نفس اليوم", "وضع الزرعة وتركيب أسنان مؤقتة في اليوم نفسه، إذا كانت حالة العظم واللثة مناسبة."], "tag": {"en": ["Implants", "Immediate"], "ar": ["الزراعة", "فوري"]}}, {"img": "/assets/images/clinic-implant-room-3d.webp", "pos": "center", "en": ["Bone Grafting", "Rebuilding bone in the jaw so there is enough support to place an implant."], "ar": ["ترقيع العظم", "إعادة بناء العظم في الفك لتوفير دعم كافٍ لوضع الزرعة."], "tag": {"en": ["Surgery", "Bone"], "ar": ["الجراحة", "العظم"]}}, {"img": "/assets/images/clinic-lounge-arch-3d.webp", "pos": "center", "en": ["Sinus Lift", "Adding bone under the sinus in the upper jaw so implants can be placed in the back teeth area."], "ar": ["رفع الجيب الأنفي", "إضافة عظم أسفل الجيب الأنفي في الفك العلوي لتمكين الزراعة في منطقة الأسنان الخلفية."], "tag": {"en": ["Surgery", "Bone"], "ar": ["الجراحة", "العظم"]}}, {"img": "/assets/images/treatment-implantology.webp", "pos": "40% 45%", "en": ["Implant-Supported Dentures", "A denture that clips onto implants, so it stays in place when you eat and speak."], "ar": ["أطقم الأسنان المثبتة على الزرعات", "طقم أسنان يُثبَّت على الزرعات فيبقى في مكانه أثناء الأكل والكلام."], "tag": {"en": ["Implants", "Dentures"], "ar": ["الزراعة", "أطقم"]}}, {"img": "/assets/images/treatment-surgery.webp", "pos": "center 25%", "en": ["Mini Dental Implants", "Narrower implants that can help stabilise a denture where there is less bone."], "ar": ["زرعات الأسنان المصغّرة", "زرعات أرفع قد تساعد على تثبيت الطقم عندما يكون العظم أقل."], "tag": {"en": ["Implants", "Mini"], "ar": ["الزراعة", "مصغّرة"]}}, {"img": "/assets/images/clinic-implant-room-3d.webp", "pos": "center", "en": ["Guided Implant Surgery", "Implants planned on a 3D scan and placed with a surgical guide for accurate positioning."], "ar": ["جراحة الزراعة الموجّهة", "زرعات يُخطَّط لها بالأشعة ثلاثية الأبعاد وتوضع بدليل جراحي لتحديد موضعها بدقة."], "tag": {"en": ["Surgery", "Guided"], "ar": ["الجراحة", "موجّهة"]}}, {"img": "/assets/images/clinic-lounge-arch-3d.webp", "pos": "center", "en": ["Implant Revision and Repair", "Assessment and treatment of existing implants or crowns that are loose, damaged or uncomfortable."], "ar": ["مراجعة الزرعات وإصلاحها", "تقييم وعلاج الزرعات أو التيجان الحالية المتحركة أو التالفة أو المزعجة."], "tag": {"en": ["Implants", "Repair"], "ar": ["الزراعة", "إصلاح"]}}]}, {"k": "aes", "href": "/aesthetic-dentistry", "img": "/assets/images/scene-dental-suite.webp", "pos": "center", "en": {"name": "Aesthetic dentistry", "lede": "Smile design, veneers, whitening and invisible braces, planned digitally around your face, your features and the way you smile."}, "ar": {"name": "تجميل الأسنان", "lede": "تصميم الابتسامة والقشور والتبييض والتقويم الشفاف، بتخطيط رقمي يناسب ملامح وجهك وطريقة ابتسامتك."}, "items": [{"img": "/assets/images/clinic-dental-window-3d.webp", "pos": "center", "en": ["Porcelain Veneers", "Thin porcelain shells bonded to the front of the teeth to change their shape, size or colour."], "ar": ["قشور البورسلين", "طبقات رقيقة من البورسلين تُلصق على واجهة الأسنان لتغيير شكلها أو حجمها أو لونها."], "tag": {"en": ["Smile", "Veneers"], "ar": ["الابتسامة", "القشور"]}}, {"img": "/assets/images/clinic-dental-room-3d.webp", "pos": "center", "en": ["Composite Veneers", "Tooth-coloured composite shaped directly on the teeth to improve their shape and colour."], "ar": ["قشور الكومبوزيت", "مادة كومبوزيت بلون الأسنان تُشكَّل مباشرة على الأسنان لتحسين شكلها ولونها."], "tag": {"en": ["Smile", "Veneers"], "ar": ["الابتسامة", "القشور"]}}, {"img": "/assets/images/treatment-aesthetic.webp", "pos": "45% 30%", "en": ["Teeth Whitening", "Professional whitening in the clinic or at home to lighten the shade of your natural teeth."], "ar": ["تبييض الأسنان", "تبييض احترافي في العيادة أو في المنزل لتفتيح درجة لون أسنانك الطبيعية."], "tag": {"en": ["Smile", "Whitening"], "ar": ["الابتسامة", "التبييض"]}}, {"img": "/assets/images/treatment-invisible-braces.webp", "pos": "50% 40%", "en": ["Smile Makeover", "A combined plan of treatments, such as whitening and veneers, to improve your overall smile."], "ar": ["تجميل الابتسامة", "خطة تجمع عدة علاجات مثل التبييض والقشور لتحسين الابتسامة بشكل عام."], "tag": {"en": ["Smile", "Full design"], "ar": ["الابتسامة", "تصميم كامل"]}}, {"img": "/assets/images/clinic-dental-window-3d.webp", "pos": "center", "en": ["Digital Smile Design", "Photos and scans used to plan and preview changes to your smile before treatment starts."], "ar": ["تصميم الابتسامة الرقمي", "صور ومسح رقمي لتخطيط تغييرات الابتسامة ومعاينتها قبل بدء العلاج."], "tag": {"en": ["Smile", "Digital"], "ar": ["الابتسامة", "رقمي"]}}, {"img": "/assets/images/clinic-dental-room-3d.webp", "pos": "center", "en": ["Clear Aligners", "A series of clear, removable trays that gradually straighten the teeth."], "ar": ["التقويم الشفاف", "سلسلة من القوالب الشفافة القابلة للإزالة تقوّم الأسنان تدريجيًا."], "tag": {"en": ["Teeth", "Orthodontic"], "ar": ["الأسنان", "تقويم"]}}, {"img": "/assets/images/treatment-aesthetic.webp", "pos": "45% 30%", "en": ["Gummy Smile Treatment", "Treatment to reduce how much gum shows when you smile. Your dentist explains the options."], "ar": ["علاج الابتسامة اللثوية", "علاج لتقليل ظهور اللثة عند الابتسام، ويشرح لك الطبيب الخيارات المتاحة."], "tag": {"en": ["Gums", "Contouring"], "ar": ["اللثة", "نحت"]}}, {"img": "/assets/images/treatment-invisible-braces.webp", "pos": "50% 40%", "en": ["Dental Crowns", "A cap that covers and protects a weak, broken or heavily filled tooth."], "ar": ["تيجان الأسنان", "غطاء يكسو السن الضعيف أو المكسور أو كثير الحشوات ويحميه."], "tag": {"en": ["Teeth", "Restorative"], "ar": ["الأسنان", "ترميمي"]}}, {"img": "/assets/images/clinic-dental-window-3d.webp", "pos": "center", "en": ["Tooth-Coloured Fillings", "White composite fillings that repair decay and blend with the natural tooth."], "ar": ["الحشوات بلون الأسنان", "حشوات كومبوزيت بيضاء تعالج التسوس وتتناسق مع لون السن الطبيعي."], "tag": {"en": ["Teeth", "Restorative"], "ar": ["الأسنان", "ترميمي"]}}]}, {"k": "med", "href": "/medical-aesthetics", "img": "/assets/images/scene-treatment-room.webp", "pos": "center", "en": {"name": "Medical aesthetics", "lede": "Doctor-led injectables, skin boosters and glow treatments that work with your features, for skin that looks rested and healthy."}, "ar": {"name": "الطب التجميلي", "lede": "حقن تجميلية ومعززات للبشرة وعلاجات نضارة بإشراف طبي، تتناغم مع ملامحك لبشرة تبدو مرتاحة وصحية."}, "items": [{"img": "/assets/images/treatment-medical-aesthetics.webp", "pos": "60% 40%", "en": ["Botox", "Injections that relax the muscles behind frown lines and crow's feet. Results vary from person to person."], "ar": ["البوتوكس", "حقن تُرخي العضلات المسببة لخطوط العبوس وتجاعيد العين، وتختلف النتائج من شخص لآخر."], "tag": {"en": ["Face", "Injectable"], "ar": ["الوجه", "حقن"]}}, {"img": "/assets/images/clinic-aesthetics-room-3d.webp", "pos": "center", "en": ["Dermal Fillers", "Hyaluronic acid fillers that add volume to areas such as the cheeks, chin and jawline."], "ar": ["الفيلر", "فيلر بحمض الهيالورونيك يضيف الامتلاء لمناطق مثل الخدين والذقن وخط الفك."], "tag": {"en": ["Face", "Injectable"], "ar": ["الوجه", "حقن"]}}, {"img": "/assets/images/treatment-skin-rejuvenation.webp", "pos": "55% 40%", "en": ["Lip Fillers", "Hyaluronic acid filler to add shape, definition or volume to the lips."], "ar": ["فيلر الشفاه", "فيلر بحمض الهيالورونيك لإضافة الشكل أو التحديد أو الامتلاء للشفاه."], "tag": {"en": ["Lips", "Injectable"], "ar": ["الشفاه", "حقن"]}}, {"img": "/assets/images/treatment-cosmetic.webp", "pos": "45% 40%", "en": ["Skin Boosters", "Micro-injections of hydrating ingredients to improve skin quality and hydration."], "ar": ["معززات البشرة", "حقن دقيقة بمكونات مرطبة لتحسين جودة البشرة وترطيبها."], "tag": {"en": ["Skin", "Injectable"], "ar": ["البشرة", "حقن"]}}, {"img": "/assets/images/treatment-medical-aesthetics.webp", "pos": "60% 40%", "en": ["PRP Facial", "Platelet-rich plasma from your own blood applied to the skin to support renewal."], "ar": ["علاج الوجه بالبلازما (PRP)", "بلازما غنية بالصفائح من دمك تُطبَّق على البشرة لدعم تجددها."], "tag": {"en": ["Skin", "Regenerative"], "ar": ["البشرة", "تجديدي"]}}, {"img": "/assets/images/clinic-aesthetics-room-3d.webp", "pos": "center", "en": ["Chemical Peels", "A solution that removes the outer layer of skin to improve tone and texture."], "ar": ["التقشير الكيميائي", "محلول يزيل الطبقة الخارجية من البشرة لتحسين لونها وملمسها."], "tag": {"en": ["Skin", "Peel"], "ar": ["البشرة", "تقشير"]}}, {"img": "/assets/images/treatment-skin-rejuvenation.webp", "pos": "55% 40%", "en": ["Microneedling", "Fine needles create tiny channels in the skin to support collagen and improve texture."], "ar": ["الوخز بالإبر الدقيقة", "إبر دقيقة تُحدث قنوات صغيرة في البشرة لدعم الكولاجين وتحسين الملمس."], "tag": {"en": ["Skin", "Collagen"], "ar": ["البشرة", "كولاجين"]}}, {"img": "/assets/images/treatment-cosmetic.webp", "pos": "45% 40%", "en": ["HydraFacial", "Cleansing, exfoliation and hydration in one gentle treatment with no downtime."], "ar": ["هيدرافيشل", "تنظيف وتقشير وترطيب في علاج لطيف واحد دون فترة نقاهة."], "tag": {"en": ["Skin", "Facial"], "ar": ["البشرة", "عناية بالوجه"]}}, {"img": "/assets/images/treatment-medical-aesthetics.webp", "pos": "60% 40%", "en": ["Acne Treatment", "A doctor-led plan to treat active acne and reduce future breakouts."], "ar": ["علاج حب الشباب", "خطة يقودها الطبيب لعلاج حب الشباب النشط والحد من ظهوره مستقبلًا."], "tag": {"en": ["Skin", "Clinical"], "ar": ["البشرة", "علاجي"]}}, {"img": "/assets/images/clinic-aesthetics-room-3d.webp", "pos": "center", "en": ["Pigmentation Treatment", "Treatment for dark spots and uneven skin tone, planned after a skin assessment."], "ar": ["علاج التصبّغات", "علاج للبقع الداكنة وعدم تجانس لون البشرة بعد تقييم البشرة."], "tag": {"en": ["Skin", "Clinical"], "ar": ["البشرة", "علاجي"]}}]}];
    const PG = { 'Dental Implants': '/dental-implants', 'Full Mouth Dental Implants': '/full-mouth-dental-implants', 'Same-Day Dental Implants': '/same-day-dental-implants', 'Porcelain Veneers': '/porcelain-veneers', 'Teeth Whitening': '/teeth-whitening', 'Clear Aligners': '/clear-aligners', 'Botox': '/botox', 'Dermal Fillers': '/dermal-fillers', 'Skin Boosters': '/skin-boosters' };
    const deptKeys = ['imp', 'aes', 'med'];
    const deptName = {}; TRT.forEach((dp) => { deptName[dp.k] = dp[L].name; });
    const q = (st.otQ || '').trim().toLowerCase();
    const dsel = st.otDept || 'all';
    const allT = [];
    TRT.forEach((dp) => dp.items.forEach((it) => allT.push({
      dk: dp.k, href: dp.href + '#included', img: it.img, pos: it.pos,
      name: it[L][0], desc: it[L][1], tagA: it.tag[L][0], tagB: it.tag[L][1],
      hay: [it.en[0], it.ar[0], it[L][1], it.tag.en.join(' '), it.tag.ar.join(' '), dp.en.name, dp.ar.name].join(' ').toLowerCase()
    })));
    const match = (x) => (!q || x.hay.indexOf(q) >= 0);
    const tGroups = deptKeys.filter((k2) => dsel === 'all' || dsel === k2).map((k2) => {
      const list = allT.filter((x) => x.dk === k2 && match(x));
      return { t: deptName[k2], n: list.length, items: list };
    }).filter((g) => g.n > 0);
    const countIn = (k2) => allT.filter((x) => (k2 === 'all' || x.dk === k2) && match(x)).length;
    const ot = {
      bookVisit: AR ? 'احجز زيارة' : 'Book a visit',
      start: AR ? {"eyebrow": "لا تعرف من أين تبدأ؟", "title": {"before": "ابدأ", "script": "بحوار", "after": ""}, "lede": "لا تحتاج إلى معرفة العلاج المناسب مسبقًا. احجز استشارة مريحة لمدة 30 دقيقة وسنرشدك.", "steps": [{"t": "الاستشارة", "b": "نستمع ونقيّم ونجيب عن أسئلتك، دون ضغط أو التزام."}, {"t": "خطتك الشخصية", "b": "خيارات واضحة ومواعيد وتكاليف نتفق عليها قبل البدء."}, {"t": "ابدأ عندما تكون مستعدًا", "b": "علاج بالوتيرة التي تناسبك ومع الطبيب نفسه من البداية حتى النهاية."}], "cta": "احجز استشارة"} : {"eyebrow": "Not sure where to start?", "title": {"before": "Start with a", "script": "conversation", "after": ""}, "lede": "You do not need to know which treatment you want. Book a relaxed 30-minute consultation and we will guide you.", "steps": [{"t": "Consultation", "b": "We listen, assess and answer your questions, with no pressure and no obligation."}, {"t": "Your personal plan", "b": "Clear options, timings and costs, agreed with you before anything begins."}, {"t": "Begin when ready", "b": "Treatment at your pace, with the same doctor from start to finish."}], "cta": "Book a consultation"},
      eyebrow: AR ? 'علاجاتنا · فيريتاس بوليكلينك دبي' : 'Our treatments · Veritas Polyclinic Dubai',
      titleBefore: AR ? 'اعثر على' : 'Find your', titleScript: AR ? 'علاجك' : 'treatment',
      lede: AR ? 'زراعة الأسنان المتقدمة وطب الأسنان التجميلي والطب التجميلي تحت سقف واحد، بإشراف أطباء مرخّصين من هيئة الصحة بدبي. تصفّح أقسامنا الثلاثة لتجد العلاج المناسب لك.' : 'Advanced implantology, aesthetic dentistry and medical aesthetics under one roof, led by DHA-licensed doctors. Browse our three departments to find the treatment that is right for you.',
      stats: [
        { n: String(allT.length), l: AR ? 'علاجًا' : 'Treatments' },
        { n: '3', l: AR ? 'أقسام' : 'Departments' }

      ],
      deptTitle: AR ? 'أقسامنا' : 'Our departments',
      dhEyebrow: AR ? 'العلاجات' : 'Treatments', crumbAria: AR ? 'مسار التنقل' : 'Breadcrumb', crumbHome: AR ? 'الرئيسية' : 'Home', crumbHere: AR ? 'علاجاتنا' : 'Our treatments', dhBefore: AR ? 'اكتشف' : 'Explore our', dhScript: AR ? 'علاجاتنا' : 'treatments',
      explore: AR ? 'اكتشف القسم' : 'Explore',
      depts: TRT.map((dp) => ({ name: dp[L].name, lede: dp[L].lede, img: dp.img, pos: dp.pos, href: dp.href, count: dp.items.length + (AR ? ' علاجًا' : ' treatments'), links: dp.items.filter((it) => PG[it.en[0]]).map((it) => ({ l: it[L][0], h: PG[it.en[0]] })) })),
      listTitle: AR ? 'قائمة العلاجات' : 'Treatment directory',
      searchLabel: AR ? 'ابحث عن علاج' : 'Search treatments',
      searchPh: AR ? 'ابحث باسم العلاج، مثل الفيلر أو التبييض أو الزراعة…' : 'Search by treatment, e.g. fillers, whitening, implants…',
      q: st.otQ || '',
      onQ: (e) => this.setState({ otQ: (e && e.target && e.target.value) || '' }),
      deptLabel: AR ? 'القسم' : 'Department',
      opts: [{ v: 'all', l: AR ? 'كل الأقسام' : 'All departments' }].concat(deptKeys.map((k2) => ({ v: k2, l: deptName[k2] }))).map((o) => Object.assign(o, { sel: dsel === o.v, notSel: dsel !== o.v })),
      onDept: (e) => this.setState({ otDept: (e && e.target && e.target.value) || 'all' }),
      chips: ['all'].concat(deptKeys).map((k2) => ({
        l: k2 === 'all' ? (AR ? 'الكل' : 'All') : deptName[k2], n: String(countIn(k2)),
        cls: dsel === k2 ? 'is-on' : '', pressed: dsel === k2 ? 'true' : 'false',
        pick: () => this.setState({ otDept: k2 })
      })),
      groups: tGroups,
      empty: tGroups.length === 0,
      emptyTxt: AR ? 'لا يوجد علاج يطابق بحثك.' : 'No treatment matches your search.',
      resetTxt: AR ? 'عرض كل العلاجات' : 'Show all treatments',
      reset: () => this.setState({ otQ: '', otDept: 'all' }),
      ctaT: AR ? 'غير متأكد أي علاج يناسبك؟ احجز استشارة وسنرشدك.' : 'Not sure which treatment is right for you? Book a consultation and we will guide you.',
      ctaBtn: AR ? 'احجز استشارة' : 'Book a consultation', ctaDocs: AR ? 'تعرّف على أطبائنا' : 'Meet our doctors'
    };
    const sel = selIdx === null || selIdx === undefined ? { name: '', title: '', spec: '' } : d.doctors[selIdx];

    // month calendar — bookable: tomorrow up to 60 days ahead, Fridays closed (placeholder rule)
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const first = new Date(today.getFullYear(), today.getMonth(), 1);
    const last = new Date(today); last.setDate(today.getDate() + 60);
    const maxOff = (last.getFullYear() - first.getFullYear()) * 12 + last.getMonth() - first.getMonth();
    const off = Math.min(Math.max(st.calOff || 0, 0), maxOff);
    const view = new Date(first.getFullYear(), first.getMonth() + off, 1);
    const lead = (view.getDay() + 6) % 7; // Monday first
    const inMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const cells = [];
    for (let k = 0; k < lead; k++) cells.push({ num: '', cls: 'is-blank', pressed: 'false', off: 'true', aria: '', tab: '-1', pick: () => {} });
    for (let n = 1; n <= inMonth; n++) {
      const x = new Date(view.getFullYear(), view.getMonth(), n);
      const ts = x.getTime();
      const closed = x.getDay() === 5;
      const off2 = ts <= today.getTime() || ts > last.getTime() || closed;
      const selected = st.date === ts;
      cells.push({
        num: x.toLocaleDateString(locale, { day: 'numeric' }),
        cls: [off2 ? 'is-off' : '', closed && ts > today.getTime() ? 'is-closed' : '', selected ? 'is-selected' : '', ts === today.getTime() ? 'is-today' : ''].join(' '),
        pressed: selected ? 'true' : 'false',
        off: off2 ? 'true' : 'false',
        aria: x.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' }),
        tab: off2 ? '-1' : '0',
        pick: off2 ? () => {} : () => this.setState({ date: ts, bkErr: Object.assign({}, (this.state && this.state.bkErr) || {}, { slot: false }) })
      });
    }
    while (cells.length % 7) cells.push({ num: '', cls: 'is-blank', pressed: 'false', off: 'true', aria: '', tab: '-1', pick: () => {} });
    const wdBase = new Date(2024, 0, 1); // a Monday
    const cal = {
      month: view.toLocaleDateString(locale, { month: 'long', year: 'numeric' }),
      weekdays: [0, 1, 2, 3, 4, 5, 6].map((k) => { const x = new Date(wdBase); x.setDate(1 + k); return { label: x.toLocaleDateString(locale, { weekday: 'short' }) }; }),
      cells: cells,
      prevCls: off <= 0 ? 'is-off' : '',
      nextCls: off >= maxOff ? 'is-off' : '',
      prevLabel: lang === 'ar' ? 'الشهر السابق' : 'Previous month',
      nextLabel: lang === 'ar' ? 'الشهر التالي' : 'Next month',
      prev: () => { if (off > 0) this.setState({ calOff: off - 1 }); },
      next: () => { if (off < maxOff) this.setState({ calOff: off + 1 }); },
      closedNote: lang === 'ar' ? 'العيادة مغلقة أيام الجمعة' : 'Clinic closed on Fridays'
    };
    const selDate = typeof st.date === 'number' ? new Date(st.date).toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' }) : '';
    // 30-minute appointments: 10:00–13:00 and 16:00–20:00 (placeholder hours)
    const slots = [];
    [[600, 780], [960, 1200]].forEach(([a, b]) => { for (let m = a; m < b; m += 30) slots.push(m); });
    const hm = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
    const times = slots.map((m, i) => ({
      label: hm(m),
      end: '–' + hm(m + 30),
      cls: st.time === i ? 'is-selected' : '',
      pressed: st.time === i ? 'true' : 'false',
      pick: () => this.setState({ time: i, bkErr: Object.assign({}, st.bkErr, { slot: false }) })
    }));

    const selList = selIdx === null || selIdx === undefined ? [] : d.doctors[selIdx].services;
    const services = selList.map((x, i) => ({
      label: x,
      cls: st.svc === i ? 'is-selected' : '',
      pressed: st.svc === i ? 'true' : 'false',
      pick: () => this.setState({ svc: i, bkErr: Object.assign({}, (this.state && this.state.bkErr) || {}, { service: false }) })
    }));
    const selSvc = typeof st.svc === 'number' && selList[st.svc] ? selList[st.svc] : '';

    if (!this._bk) this._bk = { name: '', mobile: '' };
    const bk = this._bk;
    const bkErr = Object.assign({ service: false, slot: false, name: false, mobile: false }, st.bkErr || {});
    const setErr = (k, v) => this.setState({ bkErr: Object.assign({}, (this.state && this.state.bkErr) || {}, { [k]: v }) });

    const doneText = st.done ? this._fmt(d.dialog.done, {
      name: (st.doneName || '').split(' ')[0],
      doctor: sel.name,
      date: selDate,
      time: typeof st.time === 'number' ? hm(slots[st.time]) : '',
      service: selSvc,
      mobile: st.doneMobile || ''
    }) : '';

    const waVars = {
      name: (st.doneName || '').split(' ')[0], doctor: sel.name, service: selSvc, date: selDate,
      time: typeof st.time === 'number' ? hm(slots[st.time]) : '', mobile: st.doneMobile || ''
    };
    const waSent = st.wa === 'sent' || (!!st.done && !st.wa);
    const waMsg = st.done ? this._fmt(d.dialog.waMsg, waVars) : '';
    const waTime = new Date(st.doneAt || Date.now()).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });

    return {
      lt: (() => { const A = lang === 'ar'; const e = st.ltErr || {}; return {
        eyebrow: A ? 'احجز استشارة' : 'Book a consultation',
        titleBefore: A ? 'لنتحدث' : "Let's", titleScript: A ? 'معًا' : 'talk',
        lede: A ? 'اترك بياناتك وسيتصل بك فريقنا للإجابة عن أسئلتك وتحديد الوقت المناسب لك.' : 'Leave your details and our team will call you back to answer your questions and find a time that suits you.',
        talk: A ? 'تحدّث مع فريقنا اليوم' : 'Talk to our team today',
        waAria: A ? 'راسلنا عبر واتساب' : 'WhatsApp us', mailAria: A ? 'راسلنا عبر البريد الإلكتروني' : 'Email us',
        formTitle: A ? 'اطلب معاودة الاتصال' : 'Request a call back',
        name: A ? 'الاسم الكامل' : 'Full name', namePh: A ? 'اسمك' : 'Your name',
        email: A ? 'البريد الإلكتروني' : 'Email', phone: A ? 'الهاتف' : 'Phone',
        treat: A ? 'العلاج المطلوب' : 'Treatment of interest', treatPh: A ? 'اختر العلاج' : 'Choose a treatment',
        opts: A ? ['زراعة الأسنان المتقدمة', 'طب الأسنان التجميلي', 'الطب التجميلي', 'لست متأكدًا بعد'] : ['Advanced Implantology', 'Aesthetic Dentistry', 'Medical Aesthetics', 'Not sure yet'],
        consent: A ? 'أوافق على أن تتواصل معي العيادة.' : 'I agree to be contacted by the clinic.',
        submitTxt: A ? 'اطلب معاودة الاتصال' : 'Request a call back',
        errName: A ? 'أدخل اسمك الكامل.' : 'Enter your full name so we know who to ask for.',
        errEmail: A ? 'أدخل بريدًا إلكترونيًا صحيحًا.' : 'Enter a valid email, e.g. name@example.com.',
        errMobile: A ? 'أدخل رقم جوال إماراتي صحيح، مثل 050 123 4567.' : 'Enter a valid UAE mobile number, e.g. 050 123 4567 or +971 50 123 4567.',
        errConsent: A ? 'ضع علامة في المربع لنتمكن من التواصل معك.' : 'Tick the box so we can contact you.',
        eName: !!e.name, eEmail: !!e.email, eMobile: !!e.mobile, eConsent: !!e.consent,
        showForm: !st.ltSent, sent: !!st.ltSent,
        thanks: A ? 'شكرًا لك، ' + (st.ltName || '') + '.' : 'Thank you, ' + (st.ltName || '') + '.',
        will: A ? 'سنتواصل معك قريبًا على ' + (st.ltMobile || '') + '.' : "We'll be in touch on " + (st.ltMobile || '') + ' shortly.',
        againTxt: A ? 'إرسال طلب آخر' : 'Send another request',
        again: () => this.setState({ ltSent: false, ltErr: {} }),
        submit: (ev) => {
          if (ev && ev.preventDefault) ev.preventDefault();
          const f = ev && ev.target && ev.target.elements; if (!f) return;
          const err = { name: !f.name.value.trim(), email: !/.+@.+\..+/.test(f.email.value.trim()), mobile: (!/^(?:00971|971|0)?5[024568]\d{7}$/.test(String(f.mobile.value).replace(/\D/g, ''))), consent: !f.consent.checked };
          if (err.name || err.email || err.mobile || err.consent) { this.setState({ ltErr: err }); return; }
          this.setState({ ltSent: true, ltErr: {}, ltName: f.name.value.trim(), ltMobile: f.mobile.value.trim() });
        }
      }; })(),
      ots: (() => { const S = {"en": {"eyebrow": "Not sure where to start?", "title": {"before": "Start with a", "script": "conversation", "after": ""}, "lede": "You do not need to know which treatment you want. Book a relaxed 30-minute consultation and we will guide you.", "steps": [{"t": "Consultation", "b": "We listen, assess and answer your questions, with no pressure and no obligation."}, {"t": "Your personal plan", "b": "Clear options, timings and costs, agreed with you before anything begins."}, {"t": "Begin when ready", "b": "Treatment at your pace, with the same doctor from start to finish."}], "cta": "Book a consultation", "call": "Request a call back"}, "ar": {"eyebrow": "لا تعرف من أين تبدأ؟", "title": {"before": "ابدأ", "script": "بحوار", "after": ""}, "lede": "لا تحتاج إلى معرفة العلاج المناسب مسبقًا. احجز استشارة مريحة لمدة 30 دقيقة وسنرشدك.", "steps": [{"t": "الاستشارة", "b": "نستمع ونقيّم ونجيب عن أسئلتك، دون ضغط أو التزام."}, {"t": "خطتك الشخصية", "b": "خيارات واضحة ومواعيد وتكاليف نتفق عليها قبل البدء."}, {"t": "ابدأ عندما تكون مستعدًا", "b": "علاج بالوتيرة التي تناسبك ومع الطبيب نفسه من البداية حتى النهاية."}], "cta": "احجز استشارة", "call": "اطلب معاودة الاتصال"}}[lang === 'ar' ? 'ar' : 'en']; return Object.assign({}, S, { steps: S.steps.map((x, i) => ({ t: x.t, b: x.b, n: '0' + (i + 1) })) }); })(),
      ft: (() => { const A = lang === 'ar'; return {
        homeAria: A ? 'فيريتاس بوليكلينك — الصفحة الرئيسية' : 'Veritas Polyclinic — home',
        about: A ? 'تجمع فيريتاس بوليكلينك دبي زراعة الأسنان وتجميل الأسنان والطب التجميلي في عيادة واحدة مرخّصة من هيئة الصحة بدبي، مع استشارة صادقة وخطة علاج مكتوبة وواضحة لكل مريض.' : 'Veritas Polyclinic Dubai brings dental implants, cosmetic dentistry and medical aesthetics together in one DHA-licensed clinic, with an honest consultation and a clear, written plan for every patient.',
        lic: A ? 'ترخيص هيئة الصحة بدبي: [رقم ترخيص المنشأة]' : 'DHA licence: [Facility licence no.]',
        touch: A ? 'تواصل معنا' : 'Get in touch', socialAria: A ? 'وسائل التواصل الاجتماعي' : 'Social media',
        clinic: A ? 'العيادة' : 'Clinic', wa: A ? 'واتساب' : 'WhatsApp',
        links: A ? 'روابط سريعة' : 'Quick links',
        nav: [
          { l: A ? 'الرئيسية' : 'Home', href: '/' },
          { l: A ? 'علاجاتنا' : 'Our Treatments', href: '/our-treatments' },
          { l: A ? 'زراعة الأسنان المتقدمة' : 'Advanced Implantology', href: '/advanced-implantology' },
          { l: A ? 'طب الأسنان التجميلي' : 'Aesthetic Dentistry', href: '/aesthetic-dentistry' },
          { l: A ? 'الطب التجميلي' : 'Medical Aesthetics', href: '/medical-aesthetics' },
          { l: A ? 'أطباؤنا' : 'Our Doctors', href: '/our-doctors' },
          { l: A ? 'من نحن' : 'About Us', href: '/about' },
          { l: A ? 'تواصل معنا' : 'Contact', href: '/contact' }
        ],
        visit: A ? 'زورونا' : 'Visit us',
        addr: A ? 'شارع جميرا، شارع أم سقيم، بجانب ماكدونالدز، مقابل مرسى العرب، دبي' : 'Jumeirah Road, Umm Suqeim Street, next to McDonald’s, opposite Mursa Arab, Dubai',
        hours: A ? '[ساعات العمل]' : '[Opening hours]',
        parking: A ? '[تفاصيل مواقف السيارات]' : '[Parking details]',
        book: A ? 'احجز زيارة' : 'Book a visit'
      }; })(),
      toForm: (e) => { const el = document.getElementById('contact'); if (el) { if (e) e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); const x = el.querySelector('input'); if (x) setTimeout(() => { try { x.focus({ preventScroll: true }); } catch (z) {} }, 600); } },
      t: t,
      d: d,
      lang: lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      headerCls: st.scrolled ? 'header--solid' : '',
      menuCls: menuOpen ? 'is-open' : '',
      menuExpanded: menuOpen ? 'true' : 'false',
      openMenu: () => this.setState({ menuOpen: true }),
      closeMenu: () => this.setState({ menuOpen: false }),
      openBook: (e) => { if ((window.innerWidth || 0) > 1024 && !(e && e.currentTarget && e.currentTarget.getAttribute && e.currentTarget.getAttribute('data-drawer') === '1')) { return; } if (e && e.preventDefault) e.preventDefault(); try { document.documentElement.style.overflow = 'hidden'; } catch (x) {} this.setState({ bkOpen: true, ddOpen: false, mOpen: false }); },
      closeBook: () => { try { document.documentElement.style.overflow = ''; } catch (x) {} this.setState({ bkOpen: false }); },
      resetBook: () => this.setState({ bkSent: false, bkErr: false }),
      sendBook: (e) => { if (e && e.preventDefault) e.preventDefault(); const f = e && e.target && e.target.elements ? e.target.elements : null; const ok = !!(f && f.name.value.trim() && /.+@.+\..+/.test(f.email.value.trim()) && /^(?:00971|971|0)?5[024568]\d{7}$/.test(String(f.mobile.value).replace(/\D/g, '')) && f.consent.checked); if (!ok) { this.setState({ bkErr: true }); return; } this.setState({ bkSent: true, bkErr: false }); },
      toggleM: () => { const o = !(this.state || {}).mOpen; this.setState({ mOpen: o, ddOpen: false }); },
      toggleMT: (e) => { if (e && e.preventDefault) e.preventDefault(); this.setState({ mT: !(this.state || {}).mT }); },
      toggleMImp: () => this.setState({ mSub: (this.state || {}).mSub === 'imp' ? null : 'imp' }),
      toggleMAes: () => this.setState({ mSub: (this.state || {}).mSub === 'aes' ? null : 'aes' }),
      toggleMMed: () => this.setState({ mSub: (this.state || {}).mSub === 'med' ? null : 'med' }),
      toggleTreat: (e) => { if (e && e.preventDefault) e.preventDefault(); const open = !(this.state || {}).ddOpen; this.setState({ ddOpen: open, navActive: open ? 'treat' : null }); },
      closeTreat: () => this.setState({ ddOpen: false, mOpen: false, navActive: null }),
      pickTreat: () => this.setState({ ddOpen: false, mOpen: false, navActive: 'treat' }),
      navHome: () => this.setState({ ddOpen: false, mOpen: false, navActive: 'home' }),
      navDocs: () => this.setState({ ddOpen: false, mOpen: false, navActive: 'docs' }),
      navAbout: () => this.setState({ ddOpen: false, mOpen: false, navActive: 'about' }),
      navContact: () => this.setState({ ddOpen: false, mOpen: false, navActive: 'contact' }),
      toggleLang: () => this.setState({ lang: lang === 'en' ? 'ar' : 'en' }),
      setEn: () => this.setState({ lang: 'en' }),
      setAr: () => this.setState({ lang: 'ar' }),
      isEn: lang === 'en' ? 'true' : 'false',
      isAr: lang === 'ar' ? 'true' : 'false',
      enCls: lang === 'en' ? 'is-current' : '',
      arCls: lang === 'ar' ? 'is-current' : '',
      navItems: navItems,
      hd: hd,
      heroSteps: heroSteps,
      doctors: doctors,
      ot: ot,
      dialogOpen: selIdx !== null && selIdx !== undefined,
      sel: sel,
      closeDialog: () => this.setState({ sel: null, done: false }),
      bkDone: !!st.done,
      waSending: st.wa === 'sending',
      waSent: waSent,
      waMsg: waMsg,
      waTime: waTime,
      waStatus: this._fmt(waSent ? d.dialog.waSent : d.dialog.waSending, waVars),
      waStatusCls: waSent ? 'is-sent' : '',
      bkForm: !st.done,
      cal: cal,
      services: services,
      times: times,
      bkErr: bkErr,
      doneText: doneText,
      onName: (e) => { bk.name = e.target.value; if (bkErr.name) setErr('name', false); },
      onMobile: (e) => { bk.mobile = e.target.value; if (bkErr.mobile) setErr('mobile', false); },
      confirm: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const next = {
          service: typeof st.svc !== 'number',
          slot: typeof st.date !== 'number' || typeof st.time !== 'number',
          name: bk.name.trim().length < 2,
          mobile: !/^(?:00971|971|0)?5[024568]\d{7}$/.test(String(bk.mobile.trim()).replace(/\D/g, ''))
        };
        if (next.service || next.slot || next.name || next.mobile) { this.setState({ bkErr: next }); return; }
        // Prototype only: in production Laravel saves the booking and a queued job sends the
        // approved WhatsApp template via the WhatsApp Business (Cloud) API.
        clearTimeout(this._waTimer);
        this.setState({ done: true, wa: 'sending', doneAt: Date.now(), doneName: bk.name.trim(), doneMobile: bk.mobile.trim(), bkErr: {} });
        this._waTimer = setTimeout(() => this.setState({ wa: 'sent' }), 1600);
      }
    };
  }
}
