// Page behaviour, carried over unchanged from the design prototype.
import { DCLogic } from '~/utils/dc-logic.js'

export default class Component extends DCLogic {
  dict() {
    if (!this._dict) this._dict = {"site": {"en": {"meta": {"title": "Log in | Veritas Polyclinic Dubai", "description": "Veritas Polyclinic Dubai — advanced implantology, aesthetic dentistry, medical aesthetics and cosmetic treatments, planned around your face, your features and your goals."}, "lang": {"switchLabel": "العربية", "switchLang": "ar", "switchAria": "Switch to Arabic"}, "clinic": {"name": "Veritas Polyclinic", "brandLine": "Veritas Polyclinic · Dubai", "doctorName": "Dr. Rawa Taher", "doctorRole": "Founder", "hours": "[DAYS · HOURS]", "address": "Jumeirah Road, Umm Suqeim Street, next to McDonald’s, opposite Mursa Arab, Dubai, UAE", "addressShort": "Jumeirah Road, Umm Suqeim Street", "landmark": "Next to McDonald’s, opposite Mursa Arab", "city": "Dubai, UAE", "parking": "[PARKING INFO]"}, "nav": {"home": "Home", "about": "About us", "treatments": "Treatments", "approach": "Our approach", "contact": "Contact", "location": "Location"}, "header": {"homeAria": "Veritas Polyclinic — home", "bookVisit": "Book a visit", "menu": "Menu", "close": "Close", "menuAria": "Site menu", "navAria": "Primary"}, "hero": {"eyebrow": "Implantology & aesthetics · Dubai", "title": {"before": "The art of", "script": "natural", "after": "beauty"}, "lede": "Advanced implantology, aesthetic dentistry, medical aesthetics and cosmetic treatments — planned around your face, your features and your goals.", "viewTreatments": "View treatments", "photoAlt": "Woman with clear, glowing skin in profile against a soft sage-green wall", "servicesAria": "Services", "marquee": ["Advanced implantology", "Aesthetic dentistry", "Medical aesthetics", "Cosmetic treatments", "Smile design", "Porcelain veneers"]}, "about": {"eyebrow": "About us", "title": {"before": "Trusted & professional in", "script": "aesthetic care", "after": ""}, "p1": "Welcome to Veritas Polyclinic – your trusted partner for advanced implantology, aesthetic dentistry, medical aesthetics and cosmetic treatments in Dubai. We offer a personal and innovative approach in which the well-being of every patient is central, in a modern clinic designed with your comfort in mind.", "p2": "Whether you are looking for dental implants, a smile makeover or cosmetic treatments for your face and skin, our specialists work together under one roof. We combine the latest technologies with a personal touch to deliver natural-looking results and the care you deserve.", "doctorAlt": "{name}, founder of Veritas Polyclinic", "galleryAria": "Inside the clinic", "showPhoto": "Show photo: {alt}", "gallery": ["Treatment room with a sage-green dental chair and garden view", "Reception desk with warm lighting and fresh flowers", "Patient lounge with sofas and armchairs"]}, "treatments": {"eyebrow": "Treatments", "title": {"before": "What can we do", "script": "for you?", "after": ""}, "items": [{"title": "Aesthetic dentistry", "alt": "Smiling patient during a dental check-up"}, {"title": "Medical aesthetics", "alt": "Practitioner in gloves giving a lip filler treatment"}, {"title": "Cosmetic treatments", "alt": "Relaxed client receiving a facial skin treatment with a hydro-facial device"}, {"title": "Skin rejuvenation", "alt": "Client receiving a microneedling skin treatment"}, {"title": "Invisible braces", "alt": "Close-up of a clear aligner being fitted over front teeth"}, {"title": "Surgery", "alt": "Dental surgeon and assistant in sterile gowns treating a patient"}]}, "approach": {"eyebrow": "Our approach", "title": {"before": "Four steps,", "script": "never rushed", "after": ""}, "steps": [{"title": "Listen", "body": "A relaxed consultation about what you would like to change, with a thorough assessment of your teeth, face and skin."}, {"title": "Design", "body": "Photos, scans and digital previews, with clear options and costs agreed before anything begins."}, {"title": "Treat", "body": "Precise, minimally invasive treatment that respects your natural features, at a pace that feels comfortable."}, {"title": "Aftercare", "body": "Review visits, a personal care plan and simple at-home guidance so your results last."}]}, "booking": {"eyebrow": "Book a visit", "title": {"before": "Book in", "script": "three", "after": "steps"}, "cta": "Start booking", "stepLabel": "No.0{n}", "steps": [{"title": "Choose a department", "body": "Implantology, aesthetic dentistry, medical aesthetics or cosmetic treatments."}, {"title": "Pick your doctor & time", "body": "Live available dates and slots for each doctor."}, {"title": "Confirmed by SMS or WhatsApp", "body": "Pay at reception when you arrive."}]}, "faq": {"eyebrow": "Questions", "titleLine1": "Good", "title": {"before": "to", "script": "know", "after": ""}, "items": [{"q": "Will my results look natural?", "a": "Every treatment is planned around your face and features, and discussed or previewed with you before anything begins."}, {"q": "Are dental implants a long-term solution?", "a": "Implants are designed to last. With good oral hygiene and regular check-ups they can serve you for many years — your specialist will explain what to expect in your case."}, {"q": "Are the treatments painful?", "a": "Dental procedures are carried out under local anaesthetic, and numbing options are used for aesthetic treatments where needed. Most patients report only mild, short-lived discomfort."}, {"q": "Do I need a consultation first?", "a": "Yes. Every treatment starts with a consultation to assess your needs, discuss options and agree a plan and cost."}, {"q": "How do I pay?", "a": "Payment is made at reception on the day of your visit. [INSURANCE / INSTALMENT OPTIONS]."}]}, "contact": {"eyebrow": "Contact", "title": {"before": "Let's", "script": "talk", "after": ""}, "phone": "Phone", "email": "Email", "hours": "Hours", "callClinic": "Call the clinic", "callbackTitle": "Request a call back", "fullName": "Full name", "namePlaceholder": "Your name", "mobile": "Mobile number", "bestTime": "Best time to call", "times": {"morning": {"label": "Morning", "phrase": "in the morning"}, "afternoon": {"label": "Afternoon", "phrase": "in the afternoon"}, "evening": {"label": "Evening", "phrase": "in the evening"}}, "message": "Message (optional)", "messagePlaceholder": "e.g. I'd like a consultation about implants or skin treatments", "consentBefore": "I agree to be contacted and to the clinic's", "privacy": "privacy policy", "consentAfter": ".", "submit": "Request a call back", "thanks": "Thank you, {name}.", "willCall": "We'll call you on {mobile} {time}.", "another": "Send another request", "errors": {"name": "Enter your full name so we know who to ask for.", "mobile": "Enter a valid UAE mobile number, e.g. 050 123 4567 or +971 50 123 4567.", "consent": "Tick the box so we can contact you."}}, "location": {"eyebrow": "Location", "title": {"before": "Find the", "script": "studio", "after": ""}, "directions": "Get directions", "mapTag": "Google map embed", "address": "Address", "parking": "Parking:"}, "footer": {"visit": "Visit us", "pages": "Pages", "contact": "Contact", "appointments": "Appointments", "navAria": "Footer", "copyright": "Veritas Polyclinic Dubai", "privacy": "Privacy policy", "terms": "Terms"}}, "ar": {"meta": {"title": "تسجيل الدخول | عيادة فيريتاس دبي", "description": "عيادة فيريتاس في دبي — زراعة الأسنان المتقدمة وطب الأسنان التجميلي والطب التجميلي والعلاجات التجميلية، نخطط لها وفق ملامح وجهك وأهدافك."}, "lang": {"switchLabel": "English", "switchLang": "en", "switchAria": "التبديل إلى الإنجليزية"}, "clinic": {"name": "عيادة فيريتاس", "brandLine": "عيادة فيريتاس · دبي", "doctorName": "د. روا طاهر", "doctorRole": "المؤسس", "hours": "[الأيام · الساعات]", "address": "شارع جميرا، شارع أم سقيم، بجوار ماكدونالدز، مقابل مرسى العرب، دبي، الإمارات العربية المتحدة", "addressShort": "شارع جميرا، شارع أم سقيم", "landmark": "بجوار ماكدونالدز، مقابل مرسى العرب", "city": "دبي، الإمارات العربية المتحدة", "parking": "[معلومات المواقف]"}, "nav": {"home": "الرئيسية", "about": "من نحن", "treatments": "العلاجات", "approach": "نهجنا", "contact": "تواصل معنا", "location": "الموقع"}, "header": {"homeAria": "عيادة فيريتاس — الصفحة الرئيسية", "bookVisit": "احجز موعدًا", "menu": "القائمة", "close": "إغلاق", "menuAria": "قائمة الموقع", "navAria": "التنقل الرئيسي"}, "hero": {"eyebrow": "زراعة الأسنان والتجميل · دبي", "title": {"before": "فنّ الجمال", "script": "الطبيعي", "after": ""}, "lede": "زراعة الأسنان المتقدمة وطب الأسنان التجميلي والطب التجميلي والعلاجات التجميلية — نخطط لها وفق ملامح وجهك وأهدافك.", "viewTreatments": "تصفّح العلاجات", "photoAlt": "امرأة ببشرة صافية ومشرقة في وضعية جانبية أمام جدار بلون أخضر هادئ", "servicesAria": "خدماتنا", "marquee": ["زراعة الأسنان المتقدمة", "طب الأسنان التجميلي", "الطب التجميلي", "العلاجات التجميلية", "تصميم الابتسامة", "قشور البورسلين"]}, "about": {"eyebrow": "من نحن", "title": {"before": "ثقة واحترافية في", "script": "الرعاية التجميلية", "after": ""}, "p1": "مرحبًا بكم في عيادة فيريتاس – شريككم الموثوق في زراعة الأسنان المتقدمة وطب الأسنان التجميلي والطب التجميلي والعلاجات التجميلية في دبي. نقدّم نهجًا شخصيًا ومبتكرًا تكون فيه سلامة كل مريض في المقام الأول، في عيادة حديثة صُمّمت لراحتكم.", "p2": "سواء كنتم تبحثون عن زراعة الأسنان أو تجميل الابتسامة أو علاجات تجميلية للوجه والبشرة، يعمل أخصائيونا معًا تحت سقف واحد. نجمع بين أحدث التقنيات واللمسة الشخصية لنقدّم نتائج طبيعية المظهر والرعاية التي تستحقونها.", "doctorAlt": "{name}، مؤسس عيادة فيريتاس", "galleryAria": "داخل العيادة", "showPhoto": "عرض الصورة: {alt}", "gallery": ["غرفة علاج بكرسي أسنان بلون أخضر هادئ وإطلالة على الحديقة", "مكتب الاستقبال بإضاءة دافئة وزهور طبيعية", "صالة انتظار المرضى بأرائك ومقاعد مريحة"]}, "treatments": {"eyebrow": "العلاجات", "title": {"before": "كيف يمكننا", "script": "مساعدتك؟", "after": ""}, "items": [{"title": "طب الأسنان التجميلي", "alt": "مريضة مبتسمة أثناء فحص الأسنان"}, {"title": "الطب التجميلي", "alt": "أخصائية ترتدي قفازات تجري علاج تعبئة الشفاه"}, {"title": "العلاجات التجميلية", "alt": "عميلة مسترخية تتلقى علاجًا لبشرة الوجه بجهاز تنظيف البشرة"}, {"title": "تجديد البشرة", "alt": "عميلة تتلقى علاج الوخز بالإبر الدقيقة للبشرة"}, {"title": "التقويم الشفاف", "alt": "صورة مقرّبة لتقويم شفاف يُثبَّت على الأسنان الأمامية"}, {"title": "الجراحة", "alt": "جرّاح أسنان ومساعدته بملابس معقّمة يعالجان مريضًا"}]}, "approach": {"eyebrow": "نهجنا", "title": {"before": "أربع خطوات،", "script": "دون استعجال", "after": ""}, "steps": [{"title": "نستمع", "body": "استشارة مريحة نتحدث فيها عمّا تودّ تغييره، مع تقييم شامل لأسنانك ووجهك وبشرتك."}, {"title": "نصمّم", "body": "صور ومسح رقمي ومعاينات رقمية، مع خيارات وتكاليف واضحة نتفق عليها قبل البدء بأي شيء."}, {"title": "نعالج", "body": "علاج دقيق وبأقل تدخّل ممكن يحترم ملامحك الطبيعية، وبوتيرة تشعر معها بالراحة."}, {"title": "نتابع", "body": "زيارات مراجعة وخطة رعاية شخصية وإرشادات منزلية بسيطة لتدوم نتائجك."}]}, "booking": {"eyebrow": "احجز موعدًا", "title": {"before": "احجز في", "script": "ثلاث", "after": "خطوات"}, "cta": "ابدأ الحجز", "stepLabel": "الخطوة {n}", "steps": [{"title": "اختر القسم", "body": "زراعة الأسنان أو طب الأسنان التجميلي أو الطب التجميلي أو العلاجات التجميلية."}, {"title": "اختر طبيبك والموعد", "body": "مواعيد وأوقات متاحة مباشرةً لكل طبيب."}, {"title": "تأكيد عبر الرسائل النصية أو واتساب", "body": "الدفع في الاستقبال عند وصولك."}]}, "faq": {"eyebrow": "أسئلة شائعة", "titleLine1": "معلومات", "title": {"before": "", "script": "تهمّك", "after": ""}, "items": [{"q": "هل ستبدو النتائج طبيعية؟", "a": "نخطط لكل علاج وفق ملامح وجهك، ونناقشه معك أو نعرض عليك معاينة قبل البدء بأي شيء."}, {"q": "هل زراعة الأسنان حلّ طويل الأمد؟", "a": "صُمّمت زراعة الأسنان لتدوم. ومع العناية الجيدة بنظافة الفم والفحوص المنتظمة يمكن أن تخدمك لسنوات طويلة — وسيشرح لك الأخصائي ما يمكن توقعه في حالتك."}, {"q": "هل العلاجات مؤلمة؟", "a": "تُجرى إجراءات الأسنان تحت تخدير موضعي، وتُستخدم وسائل التخدير الموضعي للعلاجات التجميلية عند الحاجة. ولا يشعر معظم المرضى إلا بانزعاج خفيف ومؤقت."}, {"q": "هل أحتاج إلى استشارة أولًا؟", "a": "نعم. يبدأ كل علاج باستشارة لتقييم احتياجاتك ومناقشة الخيارات والاتفاق على الخطة والتكلفة."}, {"q": "كيف أدفع؟", "a": "يتم الدفع في الاستقبال يوم زيارتك. [خيارات التأمين / التقسيط]."}]}, "contact": {"eyebrow": "تواصل معنا", "title": {"before": "", "script": "لنتحدّث", "after": ""}, "phone": "الهاتف", "email": "البريد الإلكتروني", "hours": "ساعات العمل", "callClinic": "اتصل بالعيادة", "callbackTitle": "اطلب معاودة الاتصال", "fullName": "الاسم الكامل", "namePlaceholder": "اسمك", "mobile": "رقم الجوال", "bestTime": "أفضل وقت للاتصال", "times": {"morning": {"label": "صباحًا", "phrase": "في الصباح"}, "afternoon": {"label": "بعد الظهر", "phrase": "بعد الظهر"}, "evening": {"label": "مساءً", "phrase": "في المساء"}}, "message": "رسالة (اختياري)", "messagePlaceholder": "مثال: أرغب في استشارة حول زراعة الأسنان أو علاجات البشرة", "consentBefore": "أوافق على التواصل معي وعلى", "privacy": "سياسة الخصوصية", "consentAfter": " الخاصة بالعيادة.", "submit": "اطلب معاودة الاتصال", "thanks": "شكرًا لك، {name}.", "willCall": "سنتصل بك على الرقم {mobile} {time}.", "another": "إرسال طلب آخر", "errors": {"name": "أدخل اسمك الكامل لنعرف بمن نتصل.", "mobile": "أدخل رقم جوال إماراتي صحيح، مثل ‎050 123 4567‎ أو ‎+971 50 123 4567‎.", "consent": "يرجى تحديد المربع لنتمكن من التواصل معك."}}, "location": {"eyebrow": "الموقع", "title": {"before": "اعثر على", "script": "عيادتنا", "after": ""}, "directions": "احصل على الاتجاهات", "mapTag": "خريطة جوجل", "address": "العنوان", "parking": "المواقف:"}, "footer": {"visit": "زورونا", "pages": "الصفحات", "contact": "تواصل", "appointments": "المواعيد", "navAria": "روابط التذييل", "copyright": "عيادة فيريتاس دبي", "privacy": "سياسة الخصوصية", "terms": "الشروط والأحكام"}}}, "page": {"en": {"hero": {"eyebrow": "Book a visit · Veritas Polyclinic Dubai", "title": {"before": "Choose your", "script": "doctor", "after": ""}, "lede": "Five specialists under one roof. Pick the doctor who fits your treatment, choose a time that suits you and pay at reception when you arrive.", "steps": ["Choose a doctor", "Pick a date & time", "Confirmed by SMS or WhatsApp"]}, "list": {"eyebrow": "Our doctors", "title": {"before": "Meet the", "script": "specialists", "after": ""}, "bookNow": "Book now", "photoSoon": "Photo coming soon", "note": "Not sure who to see? Request a call back on the home page and our team will match you with the right specialist.", "services": "Services", "duration": "30 min"}, "doctors": [{"name": "Dr. Rawa Taher", "title": "Founder · Implantologist", "spec": "Advanced dental implants, full-mouth rehabilitation and oral surgery.", "services": ["Single Tooth Implant", "Full Mouth Dental Implants", "All-on-4 Dental Implants"]}, {"name": "[Doctor name]", "title": "Aesthetic dentist", "spec": "Smile design, porcelain veneers, composite veneers and professional whitening.", "services": ["Porcelain Veneers", "Composite Veneers", "Smile Makeover"]}, {"name": "[Doctor name]", "title": "Orthodontist", "spec": "Invisible braces and clear aligners for adults and teens.", "services": ["Clear Aligners", "Digital Smile Design", "Teeth Whitening"]}, {"name": "[Doctor name]", "title": "Aesthetic physician", "spec": "Medical aesthetics: injectables, fillers and skin boosters.", "services": ["Botox", "Dermal Fillers", "Lip Fillers"]}, {"name": "[Doctor name]", "title": "Dermatologist", "spec": "Skin boosters, microneedling and pigmentation treatment.", "services": ["Microneedling", "HydraFacial", "Chemical Peels"]}], "dialog": {"eyebrow": "Book a visit", "date": "Choose a date", "time": "Available times", "confirm": "Confirm booking", "pay": "Payment is made at reception on the day of your visit.", "doneTitle": "Booking confirmed", "done": "Thank you, {name}. Your 30-minute appointment for {service} with {doctor} on {date} at {time} is booked.", "doneButton": "Done", "errors": {"slot": "Choose a date and a time.", "service": "Choose a treatment."}, "service": "Choose a treatment", "duration": "30 min", "slotNote": "Each appointment is 30 minutes.", "waSending": "Sending WhatsApp confirmation to {mobile}…", "waSent": "WhatsApp confirmation sent to {mobile}", "waFrom": "Veritas Polyclinic", "waBusiness": "Business account", "waMsg": "Hello {name}, your appointment at Veritas Polyclinic is confirmed ✅\n\nDoctor: {doctor}\nService: {service} (30 min)\nDate: {date}\nTime: {time}\nAddress: Jumeirah Road, Umm Suqeim Street, next to McDonald’s, opposite Mursa Arab\n\nPlease arrive 10 minutes early. Payment is made at reception.\nTo reschedule, call [CLINIC PHONE]."}}, "ar": {"hero": {"eyebrow": "احجز موعدًا · عيادة فيريتاس دبي", "title": {"before": "اختر", "script": "طبيبك", "after": ""}, "lede": "خمسة أخصائيين تحت سقف واحد. اختر الطبيب المناسب لعلاجك، وحدد الوقت الذي يناسبك، وادفع في الاستقبال عند وصولك.", "steps": ["اختر الطبيب", "اختر التاريخ والوقت", "تأكيد عبر الرسائل النصية أو واتساب"]}, "list": {"eyebrow": "أطباؤنا", "title": {"before": "تعرّف على", "script": "أخصائيينا", "after": ""}, "bookNow": "احجز الآن", "photoSoon": "الصورة قريبًا", "note": "لست متأكدًا من الطبيب المناسب؟ اطلب معاودة الاتصال من الصفحة الرئيسية وسيرشدك فريقنا إلى الأخصائي المناسب.", "services": "الخدمات", "duration": "30 دقيقة"}, "doctors": [{"name": "د. روا طاهر", "title": "المؤسس · أخصائي زراعة الأسنان", "spec": "زراعة الأسنان المتقدمة وإعادة تأهيل الفم بالكامل وجراحة الفم.", "services": ["زراعة سن واحد", "زراعة الأسنان للفم بالكامل", "زراعة الأسنان بتقنية All-on-4"]}, {"name": "[اسم الطبيب]", "title": "طبيب أسنان تجميلي", "spec": "تصميم الابتسامة وقشور البورسلين وقشور الكومبوزيت والتبييض.", "services": ["قشور البورسلين", "قشور الكومبوزيت", "تجميل الابتسامة"]}, {"name": "[اسم الطبيب]", "title": "أخصائي تقويم الأسنان", "spec": "التقويم الشفاف والمصففات الشفافة للبالغين والمراهقين.", "services": ["التقويم الشفاف", "تصميم الابتسامة الرقمي", "تبييض الأسنان"]}, {"name": "[اسم الطبيب]", "title": "طبيب تجميل", "spec": "الطب التجميلي: الحقن والفيلر ومعززات البشرة.", "services": ["البوتوكس", "الفيلر", "فيلر الشفاه"]}, {"name": "[اسم الطبيب]", "title": "طبيب جلدية", "spec": "معززات البشرة والوخز بالإبر الدقيقة وعلاج التصبغات.", "services": ["الوخز بالإبر الدقيقة", "هيدرافيشل", "التقشير الكيميائي"]}], "dialog": {"eyebrow": "احجز موعدًا", "date": "اختر التاريخ", "time": "الأوقات المتاحة", "confirm": "تأكيد الحجز", "pay": "يتم الدفع في الاستقبال يوم زيارتك.", "doneTitle": "تم تأكيد الحجز", "done": "شكرًا لك، {name}. تم حجز موعدك ({service} – 30 دقيقة) مع {doctor} يوم {date} الساعة {time}.", "doneButton": "تم", "errors": {"slot": "اختر التاريخ والوقت.", "service": "اختر العلاج."}, "service": "اختر العلاج", "duration": "30 دقيقة", "slotNote": "مدة كل موعد 30 دقيقة.", "waSending": "جارٍ إرسال تأكيد واتساب إلى {mobile}…", "waSent": "تم إرسال تأكيد واتساب إلى {mobile}", "waFrom": "عيادة فيريتاس", "waBusiness": "حساب أعمال", "waMsg": "مرحبًا {name}، تم تأكيد موعدك في عيادة فيريتاس ✅\n\nالطبيب: {doctor}\nالخدمة: {service} (30 دقيقة)\nالتاريخ: {date}\nالوقت: {time}\nالعنوان: شارع جميرا، شارع أم سقيم، بجوار ماكدونالدز، مقابل مرسى العرب\n\nيرجى الحضور قبل الموعد بـ 10 دقائق. يتم الدفع في الاستقبال.\nلإعادة الجدولة، اتصل على [هاتف العيادة]."}}}};
    return this._dict;
  }

  componentDidUpdate() { try { const sl = document.querySelector('.od-select select'); const v = (this.state && this.state.odDept) || 'all'; if (sl && sl.value !== v) sl.value = v; } catch (e) {} }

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
    const hdAct = st.navActive || '';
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
    // ---------- Our doctors listing ----------
    const AR = lang === 'ar';
    const deptKeys = ['imp', 'aes', 'med'];
    const deptName = AR ? { imp: 'زراعة الأسنان المتقدمة', aes: 'طب الأسنان التجميلي', med: 'الطب التجميلي' } : { imp: 'Advanced Implantology', aes: 'Aesthetic Dentistry', med: 'Medical Aesthetics' };
    const docDept = ['imp', 'aes', 'aes', 'med', 'med'];
    const q = (st.odQ || '').trim().toLowerCase();
    const dsel = st.odDept || 'all';
    const odAll = d.doctors.map((doc, i) => ({
      i: i, dk: docDept[i] || 'aes',
      name: doc.name, title: doc.title, spec: doc.spec,
      hay: [doc.name, doc.title, doc.spec, deptName[docDept[i]], (doc.services || []).join(' ')].join(' ').toLowerCase()
    }));
    const match = (x) => (!q || x.hay.indexOf(q) >= 0);
    const toCard = (x) => ({
      name: x.name, title: x.title, dept: deptName[x.dk],
      photo: photos[x.i], hasPhoto: !!photos[x.i],
      years: AR ? '[X] سنوات' : '[X] yrs', langs: AR ? 'العربية · الإنجليزية' : 'AR · EN',
      href: '/doctors/profile' + '#doc-' + x.i, aria: (AR ? 'عرض ملف ' : 'View profile of ') + x.name + ' – ' + x.title,
      go: () => { try { window.sessionStorage.setItem('veritasDoc', String(x.i)); } catch (e) {} },
      bookHref: '/booking' + '#doc-' + x.i, bookTxt: AR ? 'احجز الآن' : 'Book now', bookAria: (AR ? 'احجز مع ' : 'Book with ') + x.name
    });
    const groups = deptKeys.filter((k2) => dsel === 'all' || dsel === k2).map((k2) => {
      const list = odAll.filter((x) => x.dk === k2 && match(x));
      return { t: deptName[k2], n: list.length, docs: list.map(toCard) };
    }).filter((g) => g.n > 0);
    const countIn = (k2) => odAll.filter((x) => (k2 === 'all' || x.dk === k2) && match(x)).length;
    const od = {
      bookVisit: AR ? 'احجز زيارة' : 'Book a visit',
      eyebrow: AR ? 'أطباؤنا · فيريتاس بوليكلينك دبي' : 'Our doctors · Veritas Polyclinic Dubai',
      titleBefore: AR ? 'اعثر على' : 'Find your', titleScript: AR ? 'طبيبك المختص' : 'specialist',
      lede: AR ? 'أطباء أسنان وأخصائيو زراعة وأطباء تجميل مرخّصون من هيئة الصحة بدبي، يقدّمون نصيحة صادقة ورعاية شخصية. تصفّح حسب القسم وتعرّف على الفريق.' : 'DHA-licensed dentists, implantologists and aesthetic doctors, known for honest advice and personal care. Browse by department and meet the team.',
      stats: [
        { n: String(odAll.length), l: AR ? 'أطباء' : 'Doctors' },
        { n: '3', l: AR ? 'أقسام' : 'Departments' }

      ],
      listTitle: AR ? 'قائمة الأطباء' : 'Doctor directory',
      searchLabel: AR ? 'ابحث عن طبيب' : 'Search doctors',
      searchPh: AR ? 'ابحث باسم الطبيب أو التخصص أو العلاج…' : 'Search by doctor name, specialty or treatment…',
      q: st.odQ || '',
      onQ: (e) => this.setState({ odQ: (e && e.target && e.target.value) || '' }),
      deptLabel: AR ? 'القسم' : 'Department',
      opts: [{ v: 'all', l: AR ? 'كل الأقسام' : 'All departments' }].concat(deptKeys.map((k2) => ({ v: k2, l: deptName[k2] }))).map((o) => Object.assign(o, { sel: dsel === o.v, notSel: dsel !== o.v })),
      onDept: (e) => this.setState({ odDept: (e && e.target && e.target.value) || 'all' }),
      chips: ['all'].concat(deptKeys).map((k2) => ({
        l: k2 === 'all' ? (AR ? 'الكل' : 'All') : deptName[k2], n: String(countIn(k2)),
        cls: dsel === k2 ? 'is-on' : '', pressed: dsel === k2 ? 'true' : 'false',
        pick: () => this.setState({ odDept: k2 })
      })),
      groups: groups,
      empty: groups.length === 0,
      emptyTxt: AR ? 'لا يوجد طبيب يطابق بحثك.' : 'No doctor matches your search.',
      resetTxt: AR ? 'عرض كل الأطباء' : 'Show all doctors',
      reset: () => this.setState({ odQ: '', odDept: 'all' }),
      ctaT: AR ? 'هل أنت مستعد لحجز زيارتك؟' : 'Ready to book your visit?',
      ctaBtn: AR ? 'احجز زيارة' : 'Book a visit'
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
      acxL: {"en": {}, "ar": {}}[lang === 'ar' ? 'ar' : 'en'],
      ac: (() => { const L = lang === 'ar'; const A0 = ({"en": {"eyebrow": "Patient account", "email": "Email address", "emailPh": "you@example.com", "name": "Full name", "namePh": "Your name", "mobile": "WhatsApp number", "consent": "I agree to be contacted by the clinic about my appointments.", "otpTitle": "Enter your code", "otpSub": "We emailed a 6-digit code to", "digitAria": "Digit", "otpErr": "Please enter the 6-digit code.", "verifyTxt": "Verify", "noCode": "No code?", "resendTxt": "Send again", "changeTxt": "Change email", "digits": ["1", "2", "3", "4", "5", "6"], "errEmail": "Please check your details: a valid email is required (and name, a valid UAE mobile number such as 050 123 4567, and consent for new patients).", "errNew": "Please add your name, a valid UAE mobile number (e.g. 050 123 4567) and tick the box.", "sendTxt": "Send code", "foundT": "Welcome back", "foundP": "We found your account. Check your details below.", "contTxt": "Continue", "notYou": "Not you? Use another email", "newT": "Complete your details", "newP": "This email is new to us. Add a few details to finish.", "createTxt": "Create account and continue", "doneT": "You are signed in", "doneP": "Your details will be used for your next booking.", "doneBtn": "Book an appointment", "pendLbl": "Booking", "heldL": "Slot held for", "expT": "Your slot was released", "expP": "The 10-minute hold has ended. Please choose a time again.", "expBtn": "Choose a new time", "waBtn": "Confirm WhatsApp booking", "pT": "Almost", "pS": "booked", "pL": "Add your details and confirm with a code sent to your email. Your confirmation arrives on WhatsApp.", "detT": "Your details", "detSub": "We will email you a code to confirm your booking.", "haveQ": "Booked with us before?", "haveA": "Use your number", "newQ": "New patient?", "newA": "Enter your details", "logT": "Welcome back", "logSub": "Enter your WhatsApp number and email. We will email you a code.", "treat": "Treatment", "notSure": "Not sure yet", "login": {"title": "Welcome", "script": "back", "lede": "Sign in with your email. We send you a one-time code, so there is no password to remember.", "points": ["Book faster with your saved details.", "See your upcoming appointments.", "Get confirmations on WhatsApp."], "formTitle": "Log in or sign up", "formSub": "Enter your email. If you are new, we will create your account.", "altQ": "New to Veritas?", "altA": "Create an account", "altHref": "/signup"}, "signup": {"title": "Create your", "script": "account", "lede": "Sign up in under a minute. We verify your email with a one-time code.", "points": ["Book appointments in a few taps.", "Keep your details and visits in one place.", "Get confirmations and reminders on WhatsApp."], "formTitle": "Sign up", "formSub": "We will email you a code to verify it.", "altQ": "Already have an account?", "altA": "Log in", "altHref": "/login"}}, "ar": {"eyebrow": "حساب المريض", "email": "البريد الإلكتروني", "emailPh": "you@example.com", "name": "الاسم الكامل", "namePh": "اسمك", "mobile": "رقم واتساب", "consent": "أوافق على أن تتواصل معي العيادة بخصوص مواعيدي.", "otpTitle": "أدخل الرمز", "otpSub": "أرسلنا رمزًا من 6 أرقام إلى", "digitAria": "الرقم", "otpErr": "يرجى إدخال الرمز المكون من 6 أرقام.", "verifyTxt": "تحقق", "noCode": "لم يصلك الرمز؟", "resendTxt": "أعد الإرسال", "changeTxt": "غيّر البريد", "digits": ["1", "2", "3", "4", "5", "6"], "errEmail": "يرجى التحقق من بياناتك: البريد الإلكتروني مطلوب (والاسم ورقم جوال إماراتي صحيح مثل 050 123 4567 والموافقة للمرضى الجدد).", "errNew": "يرجى إدخال اسمك ورقم جوال إماراتي صحيح (مثل 050 123 4567) ووضع علامة الموافقة.", "sendTxt": "أرسل الرمز", "foundT": "مرحبًا بعودتك", "foundP": "وجدنا حسابك. راجع بياناتك أدناه.", "contTxt": "متابعة", "notYou": "لست أنت؟ استخدم بريدًا آخر", "newT": "أكمل بياناتك", "newP": "هذا البريد جديد لدينا. أضف بعض البيانات للإكمال.", "createTxt": "أنشئ الحساب وتابع", "doneT": "تم تسجيل دخولك", "doneP": "سنستخدم بياناتك في حجزك القادم.", "doneBtn": "احجز موعدًا", "pendLbl": "الحجز", "heldL": "الموعد محجوز لمدة", "expT": "تم تحرير موعدك", "expP": "انتهت مدة الحجز المؤقت (10 دقائق). يرجى اختيار وقت جديد.", "expBtn": "اختر وقتًا جديدًا", "waBtn": "تأكيد الحجز عبر واتساب", "pT": "اقترب", "pS": "موعدك", "pL": "أضف بياناتك وأكّد برمز يُرسل إلى بريدك الإلكتروني، وستصلك رسالة التأكيد عبر واتساب.", "detT": "بياناتك", "detSub": "سنرسل رمزًا إلى بريدك لتأكيد الحجز.", "haveQ": "حجزت معنا من قبل؟", "haveA": "استخدم رقمك", "newQ": "مريض جديد؟", "newA": "أدخل بياناتك", "logT": "مرحبًا بعودتك", "logSub": "أدخل رقم واتساب وبريدك الإلكتروني وسنرسل لك رمزًا.", "treat": "العلاج", "notSure": "لست متأكدًا بعد", "login": {"title": "مرحبًا", "script": "بعودتك", "lede": "سجّل الدخول ببريدك الإلكتروني، وسنرسل لك رمزًا لمرة واحدة دون كلمة مرور.", "points": ["احجز أسرع ببياناتك المحفوظة.", "اطّلع على مواعيدك القادمة.", "استلم التأكيدات عبر واتساب."], "formTitle": "دخول أو تسجيل", "formSub": "أدخل بريدك الإلكتروني، وإن كنت جديدًا سننشئ حسابك.", "altQ": "جديد في فيريتاس؟", "altA": "أنشئ حسابًا", "altHref": "/signup"}, "signup": {"title": "أنشئ", "script": "حسابك", "lede": "سجّل في أقل من دقيقة، ونتحقق من بريدك برمز لمرة واحدة.", "points": ["احجز مواعيدك بنقرات قليلة.", "احتفظ ببياناتك وزياراتك في مكان واحد.", "استلم التأكيدات والتذكيرات عبر واتساب."], "formTitle": "إنشاء حساب", "formSub": "سنرسل لك رمزًا للتحقق من بريدك.", "altQ": "لديك حساب؟", "altA": "تسجيل الدخول", "altHref": "/login"}}})[L ? 'ar' : 'en']; const A = Object.assign({}, A0, A0['login']); const DOCS = ({"en": [{"name": "Dr. Rawa Taher", "title": "Founder · Implantologist", "services": ["Single Tooth Implant", "Full Mouth Dental Implants", "All-on-4 Dental Implants"]}, {"name": "[Doctor name]", "title": "Aesthetic dentist", "services": ["Porcelain Veneers", "Composite Veneers", "Smile Makeover"]}, {"name": "[Doctor name]", "title": "Orthodontist", "services": ["Clear Aligners", "Digital Smile Design", "Teeth Whitening"]}, {"name": "[Doctor name]", "title": "Aesthetic physician", "services": ["Botox", "Dermal Fillers", "Lip Fillers"]}, {"name": "[Doctor name]", "title": "Dermatologist", "services": ["Microneedling", "HydraFacial", "Chemical Peels"]}], "ar": [{"name": "د. روا طاهر", "title": "المؤسس · أخصائي زراعة الأسنان", "services": ["زراعة سن واحد", "زراعة الأسنان للفم بالكامل", "زراعة الأسنان بتقنية All-on-4"]}, {"name": "[اسم الطبيب]", "title": "طبيب أسنان تجميلي", "services": ["قشور البورسلين", "قشور الكومبوزيت", "تجميل الابتسامة"]}, {"name": "[اسم الطبيب]", "title": "أخصائي تقويم الأسنان", "services": ["التقويم الشفاف", "تصميم الابتسامة الرقمي", "تبييض الأسنان"]}, {"name": "[اسم الطبيب]", "title": "طبيب تجميل", "services": ["البوتوكس", "الفيلر", "فيلر الشفاه"]}, {"name": "[اسم الطبيب]", "title": "طبيب جلدية", "services": ["الوخز بالإبر الدقيقة", "هيدرافيشل", "التقشير الكيميائي"]}]})[L ? 'ar' : 'en']; const loc = L ? 'ar-AE' : 'en-GB'; const SIGNUP = false;
        const DEMO = { 'patient@veritas.ae': { name: 'Sara Ahmed', email: 'patient@veritas.ae', mobile: '+971 50 123 4567' } };
        const dg = (x) => String(x || '').replace(/\D/g, '').slice(-9); const lookup = (em, mo) => { let pool = Object.assign({}, DEMO); try { Object.assign(pool, JSON.parse(window.localStorage.getItem('veritasUsers') || '{}')); } catch (e) {} if (pool[em]) return pool[em]; if (mo) { const k = Object.keys(pool).find((x) => dg(pool[x].mobile) === dg(mo)); if (k) return pool[k]; } return null; }; const mask = (x, n) => { x = String(x || ''); return x.length > n + 2 ? x.slice(0, n) + ' ••• ' + x.slice(-4) : x; };
        let pend = null; try { pend = JSON.parse(window.localStorage.getItem('veritasPending') || 'null'); } catch (e) {}
        const pd = pend && !pend.done && DOCS[pend.doc] ? DOCS[pend.doc] : null; let pendTxt = ''; const left = pd && pend.held ? Math.max(0, pend.held - Date.now()) : 0; const expired = !!pd && !!pend.held && left <= 0; const mmss = Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0');
        if (pd && !expired && !this._acT) this._acT = setTimeout(() => { this._acT = null; this.setState({ acTick: Date.now() }); }, 1000);
        const stg = pd && pend.stage ? pend.stage : null; const save = (o) => { try { pend.stage = o; window.localStorage.setItem('veritasPending', JSON.stringify(pend)); } catch (e) {} };
        if (pd) { const p = pend.date.split('-'); pendTxt = pd.name + ' · ' + new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short' }) + ' · ' + pend.slot; }
        const finish = (u) => { try { window.sessionStorage.setItem('veritasUser', JSON.stringify(u)); const all = JSON.parse(window.localStorage.getItem('veritasUsers') || '{}'); all[u.email] = u; window.localStorage.setItem('veritasUsers', JSON.stringify(all)); } catch (e) {}
          if (pd) { try { pend.done = true; pend.stage = null; window.localStorage.setItem('veritasPending', JSON.stringify(pend)); } catch (e) {} (() => { const a = document.createElement('a'); a.href = '/booking#confirmed'; a.style.display = 'none'; document.body.appendChild(a); a.click(); a.remove(); })(); return; } this.setState({ acStep: 4, acErr: false }); };
        const pe = stg ? stg.email : ''; const DET = SIGNUP || (!!pd && !(stg ? stg.log : st.acLog)); const step = st.acStep || (pe ? 2 : 1); const f = st.acFound || null; const curEm = st.acEmail || pe;
        return Object.assign({}, A, { isSignup: DET, isLogin: !DET, pendDet: !!pd && !st.acLog, pendLog: !!pd && !!st.acLog, noPend: !pd, toLog: () => this.setState({ acLog: true, acErr: false }), toDet: () => this.setState({ acLog: false, acErr: false }), contTxt: pd ? A.waBtn : A.contTxt, createTxt: pd ? A.waBtn : A.createTxt, title: pd ? A.pT : A.title, script: pd ? A.pS : A.script, lede: pd ? A.pL : A.lede, fTitle: pd ? (st.acLog ? A.logT : A.detT) : A.formTitle, fSub: pd ? (st.acLog ? A.logSub : A.detSub) : A.formSub, s1: !expired && step === 1, s2: !expired && step === 2, s3old: !expired && step === 3 && !!f, s3new: !expired && step === 3 && !f, s4: step === 4,
          hasErr: !!st.acErr, em: curEm, found: f ? { name: f.name, email: mask(f.email, 2), mobile: mask(f.mobile, 7) } : { name: '', email: '', mobile: '' }, hasPend: !!pd && !expired, pendTxt: pendTxt, mmss: mmss, expired: expired, treats: pd ? pd.services : [],
          send: (ev) => { ev.preventDefault(); const fm = ev.currentTarget; const em = fm.email.value.trim().toLowerCase(); let ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em); const extra = {};
            if (pd && !DET) { extra.acMobile = fm.mobile.value.trim(); ok = ok && /^(?:00971|971|0)?5[024568]\d{7}$/.test((extra.acMobile).replace(/\D/g, '')); } if (DET) { extra.acName = fm.name.value.trim(); extra.acMobile = fm.mobile.value.trim(); ok = ok && extra.acName.length > 1 && /^(?:00971|971|0)?5[024568]\d{7}$/.test((extra.acMobile).replace(/\D/g, '')) && fm.consent.checked; }
            if (!ok) { this.setState({ acErr: true }); return; } if (pd && fm.treatment) { try { pend.treat = fm.treatment.value; window.localStorage.setItem('veritasPending', JSON.stringify(pend)); } catch (e) {} } if (pd) save({ email: em, name: extra.acName || '', mobile: extra.acMobile || '', log: !DET }); this.setState(Object.assign({ acErr: false, acStep: 2, acEmail: em }, extra)); },
          next: (ev) => { const el = ev.currentTarget; el.value = el.value.replace(/\D/g, '').slice(0, 1); if (el.value && el.nextElementSibling) el.nextElementSibling.focus(); },
          verify: (ev) => { ev.preventDefault(); const code = Array.prototype.map.call(ev.currentTarget.querySelectorAll('.acx__otp input'), (i) => i.value).join(''); if (code.length < 6) { this.setState({ acErr: true }); return; }
            const u = lookup(curEm, stg ? stg.mobile : st.acMobile); if (!u && DET && stg) { finish({ name: stg.name, email: stg.email, mobile: stg.mobile }); return; } if (!u && DET) { finish({ name: st.acName, email: curEm, mobile: st.acMobile }); return; } this.setState({ acErr: false, acStep: 3, acFound: u }); },
          cont: () => finish(f),
          create: (ev) => { ev.preventDefault(); const fm = ev.currentTarget; const u = { name: fm.name.value.trim(), email: curEm, mobile: fm.mobile.value.trim() }; if (u.name.length < 2 || !/^(?:00971|971|0)?5[024568]\d{7}$/.test((u.mobile).replace(/\D/g, '')) || !fm.consent.checked) { this.setState({ acErr: true }); return; } finish(u); },
          resend: () => this.setState({ acErr: false }),
          back: () => { if (pd) save(null); this.setState({ acErr: false, acStep: 1, acFound: null }); }
        }); })(),
      lt: (() => { const A = lang === 'ar'; const e = st.ltErr || {}; return {
        eyebrow: A ? 'نحن هنا من أجلك' : 'We are here for you',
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
          const err = { name: !f.name.value.trim(), email: !/.+@.+\..+/.test(f.email.value.trim()), mobile: !/^(?:00971|971|0)?5[024568]\d{7}$/.test((f.mobile.value).replace(/\D/g, '')), consent: !f.consent.checked };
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
      sendBook: (e) => { if (e && e.preventDefault) e.preventDefault(); const f = e && e.target && e.target.elements ? e.target.elements : null; const ok = !!(f && f.name.value.trim() && /.+@.+\..+/.test(f.email.value.trim()) && /^(?:00971|971|0)?5[024568]\d{7}$/.test((f.mobile.value).replace(/\D/g, '')) && f.consent.checked); if (!ok) { this.setState({ bkErr: true }); return; } this.setState({ bkSent: true, bkErr: false }); },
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
      od: od,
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
