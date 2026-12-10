// Page behaviour, carried over unchanged from the design prototype.
import { DCLogic } from '~/utils/dc-logic.js'

export default class Component extends DCLogic {
  dict() {
    if (!this._dict) this._dict = {"en": {"meta": {"title": "Veritas Polyclinic Dubai | Implantology, Aesthetic Dentistry & Medical Aesthetics", "description": "Veritas Polyclinic Dubai — advanced implantology, aesthetic dentistry, medical aesthetics and cosmetic treatments, planned around your face, your features and your goals."}, "lang": {"switchLabel": "العربية", "switchLang": "ar", "switchAria": "Switch to Arabic"}, "clinic": {"name": "Veritas Polyclinic", "brandLine": "Veritas Polyclinic · Dubai", "doctorName": "Dr. Rawa Taher", "doctorRole": "Founder", "hours": "[DAYS · HOURS]", "address": "Jumeirah Road, Umm Suqeim Street, next to McDonald’s, opposite Mursa Arab, Dubai, UAE", "addressShort": "Jumeirah Road, Umm Suqeim Street", "landmark": "Next to McDonald’s, opposite Mursa Arab", "city": "Dubai, UAE", "parking": "[PARKING INFO]"}, "nav": {"home": "Home", "about": "About us", "treatments": "Treatments", "approach": "Our approach", "contact": "Contact", "location": "Location"}, "header": {"homeAria": "Veritas Polyclinic — home", "bookVisit": "Book a visit", "menu": "Menu", "close": "Close", "menuAria": "Site menu", "navAria": "Primary"}, "hero": {"eyebrow": "DHA-licensed clinic · Dubai", "title": {"before": "Dental implant,", "script": "cosmetic dentistry", "after": "and medical aesthetic care in Dubai", "l1": "Dental implant, cosmetic", "l2": "dentistry and medical aesthetic", "l1a": "Dental implant,", "l1s": "cosmetic", "l2s": "dentistry", "l2b": "and medical aesthetic", "l3": "care in Dubai"}, "lede": "Discover advanced dental and aesthetic care,\nthoughtfully designed around you.", "facts": ["DHA-licensed doctors", "Written treatment plans", "[Languages spoken]"], "licenceLabel": "DHA licence", "licenceNo": "[Facility licence no.]", "viewTreatments": "View treatments", "photoAlt": "Woman with clear, glowing skin in profile against a soft sage-green wall", "servicesAria": "Services", "marquee": ["Advanced implantology", "Aesthetic dentistry", "Medical aesthetics", "Cosmetic treatments", "Smile design", "Porcelain veneers"]}, "about": {"eyebrow": "Founder's note", "title": {"before": "Trusted & professional in", "script": "aesthetic care", "after": ""}, "p1": "Welcome to Veritas Polyclinic – your trusted partner for advanced implantology, aesthetic dentistry, medical aesthetics and cosmetic treatments in Dubai. We offer a personal and innovative approach in which the well-being of every patient is central, in a modern clinic designed with your comfort in mind.", "p2": "Whether you are looking for dental implants, a smile makeover or cosmetic treatments for your face and skin, our specialists work together under one roof. We combine the latest technologies with a personal touch to deliver natural-looking results and the care you deserve.", "doctorAlt": "{name}, founder of Veritas Polyclinic", "galleryAria": "Inside the clinic", "showPhoto": "Show photo: {alt}", "gallery": ["Dental treatment room at Veritas Clinic", "Reception at Veritas Clinic", "Patient lounge at Veritas Clinic"]}, "treatments": {"eyebrow": "Treatments", "title": {"before": "What can we do", "script": "for you?", "after": ""}, "items": [{"title": "Aesthetic dentistry", "alt": "Smiling patient during a dental check-up", "desc": "Smile design, porcelain veneers and professional whitening, planned digitally around your face for a natural result."}, {"title": "Medical aesthetics", "alt": "Practitioner in gloves giving a lip filler treatment", "desc": "Doctor-led injectables, skin boosters and regenerative treatments that refresh your features, rested, never overdone."}, {"title": "Advanced implantology", "alt": "Implant surgeon working on a patient, with a dental X-ray showing an implant on the screen behind", "desc": "Guided implant surgery and full-mouth rehabilitation planned on 3D scans, for strong, natural-looking teeth that last."}, {"title": "Skin rejuvenation", "alt": "Client receiving a microneedling skin treatment"}, {"title": "Invisible braces", "alt": "Close-up of a clear aligner being fitted over front teeth"}, {"title": "Surgery", "alt": "Dental surgeon and assistant in sterile gowns treating a patient"}], "explore": "Explore now", "kicker": "Our treatments", "headline": "Inspired by a desire to reveal your", "headlineScript": "natural beauty", "lede": "A considered selection of aesthetic dentistry, medical aesthetics and advanced implantology treatments, each planned around you after a personal consultation."}, "approach": {"eyebrow": "Our approach", "title": {"before": "Four steps,", "script": "never rushed", "after": ""}, "steps": [{"title": "Listen", "body": "A relaxed consultation about what you would like to change, with a thorough assessment of your teeth, face and skin."}, {"title": "Design", "body": "Photos, scans and digital previews, with clear options and costs agreed before anything begins."}, {"title": "Treat", "body": "Precise, minimally invasive treatment that respects your natural features, at a pace that feels comfortable."}, {"title": "Aftercare", "body": "Review visits, a personal care plan and simple at-home guidance so your results last."}]}, "booking": {"eyebrow": "Book a visit", "title": {"before": "Book in", "script": "four", "after": "steps"}, "cta": "Start booking", "stepLabel": "No.0{n}", "steps": [{"title": "Choose your doctor", "body": "Pick your treatment, then the doctor who specialises in it."}, {"title": "Pick a day & time", "body": "See your doctor\u2019s available days and choose the time that suits you."}, {"title": "Fill in your details", "body": "Your name and mobile number. It takes less than a minute."}, {"title": "Confirmed on WhatsApp", "body": "We send your confirmation and a reminder before your visit."}], "note": "No payment online · Pay at the clinic · Free to reschedule"}, "faq": {"eyebrow": "Questions", "titleLine1": "Good", "title": {"before": "to", "script": "know", "after": ""}, "items": [{"q": "Will my results look natural?", "a": "Every treatment is planned around your face and features, and discussed or previewed with you before anything begins."}, {"q": "Are dental implants a long-term solution?", "a": "Implants are designed to last. With good oral hygiene and regular check-ups they can serve you for many years — your specialist will explain what to expect in your case."}, {"q": "Are the treatments painful?", "a": "Dental procedures are carried out under local anaesthetic, and numbing options are used for aesthetic treatments where needed. Most patients report only mild, short-lived discomfort."}, {"q": "Do I need a consultation first?", "a": "Yes. Every treatment starts with a consultation to assess your needs, discuss options and agree a plan and cost."}, {"q": "How do I pay?", "a": "Payment is made at reception on the day of your visit. [INSURANCE / INSTALMENT OPTIONS]."}, {"q": "How long does dental implant treatment take?", "a": "Most cases take three to six months from placing the implant to fitting the final crown, while the bone heals around it. Some patients are suitable for same-day temporary teeth; your plan will show your exact timeline."}, {"q": "How long do fillers and anti-wrinkle results last?", "a": "Anti-wrinkle injections usually last three to four months. Dermal fillers last around six to eighteen months, depending on the area treated and the product used."}, {"q": "Is there any downtime?", "a": "Most aesthetic treatments need little or no downtime, with mild redness or swelling for a day or two. After implant surgery we recommend a few quiet days, and we give you clear aftercare instructions."}, {"q": "Are your doctors licensed?", "a": "Yes. All our doctors and specialists are licensed by the Dubai Health Authority (DHA) and trained in the treatments they perform."}, {"q": "Can I combine dental and aesthetic treatments?", "a": "Yes. Our dental and aesthetic teams work under one roof, so we can plan your smile and facial treatments together and schedule them in the right order."}]}, "contact": {"eyebrow": "Contact", "title": {"before": "Start with a", "script": "conversation", "after": ""}, "phone": "Phone", "email": "Email", "hours": "Hours", "callClinic": "Call the clinic", "callbackTitle": "Request a call back", "fullName": "Full name", "namePlaceholder": "Your name", "mobile": "Mobile number", "bestTime": "Best time to call", "times": {"morning": {"label": "Morning", "phrase": "in the morning"}, "afternoon": {"label": "Afternoon", "phrase": "in the afternoon"}, "evening": {"label": "Evening", "phrase": "in the evening"}}, "message": "Message (optional)", "messagePlaceholder": "e.g. I'd like a consultation about implants or skin treatments", "consentBefore": "I agree to be contacted and to the clinic's", "privacy": "privacy policy", "consentAfter": ".", "submit": "Request a call back", "thanks": "Thank you, {name}.", "willCall": "We'll be in touch on {mobile} shortly.", "another": "Send another request", "errors": {"name": "Enter your full name so we know who to ask for.", "mobile": "Enter a valid UAE mobile number, e.g. 050 123 4567 or +971 50 123 4567.", "consent": "Tick the box so we can contact you.", "email": "Enter a valid email, e.g. name@example.com."}, "emailLabel": "Email", "phoneLabel": "Phone", "treat": "Treatment of interest", "treatPh": "Choose a treatment", "consentShort": "I agree to be contacted by the clinic.", "eyebrow2": "Not sure where to start?", "lede": "You do not need to know which treatment you want. Book a relaxed 30-minute consultation and we will guide you.", "talk": "Talk to our team today", "waAria": "WhatsApp us", "callAria": "Call the clinic", "mailAria": "Email us"}, "location": {"eyebrow": "Location", "title": {"before": "Find the", "script": "studio", "after": ""}, "directions": "Get directions", "mapTag": "Google map embed", "photoAlt": "The Veritas Polyclinic building at dusk", "address": "Address", "parking": "Parking:"}, "footer": {"visit": "Visit us", "pages": "Pages", "contact": "Contact", "appointments": "Appointments", "navAria": "Footer", "copyright": "Veritas Polyclinic Dubai", "privacy": "Privacy policy", "terms": "Terms"}, "aboutClinic": {"eyebrow": "About Veritas Clinic", "title": {"before": "One clinic for your", "script": "smile and skin", "after": ""}, "p1": "Veritas Clinic brings dental implant treatment, cosmetic dentistry and medical aesthetics together in one DHA-licensed clinic in Jumeirah, Dubai.", "p2": "Every treatment starts with an honest consultation and a clear, written plan. Your doctor explains the benefits, the risks and the alternatives, so you can decide in your own time.", "stats": [{"v": "3", "l": "Services under one roof"}, {"v": "[N]", "l": "DHA-licensed doctors"}, {"v": "[N]", "l": "Languages spoken"}], "cta": "More about Veritas", "ctaTreat": "View all treatments", "statsAria": "Veritas Clinic in numbers", "photoAlt": "Reception at Veritas Clinic, Dubai"}, "heroBook": {"title": "Request a call back", "note": "Our team will contact you to arrange a time that suits you.", "name": "Name", "namePh": "Your full name", "email": "Email", "emailPh": "you@example.com", "phone": "Phone", "phonePh": "+971", "treat": "Treatment of interest", "treatPh": "Choose a treatment", "o1": "Advanced Implantology", "o2": "Aesthetic Dentistry", "o3": "Medical Aesthetics", "o4": "Not sure yet", "submit": "Request a call back", "legalA": "By submitting, you agree to our", "privacy": "Privacy Policy", "legalB": ". Please do not include medical details in this form.", "err": "Please add your name, a valid email and your phone number, and tick the box to agree to be contacted.", "doneTitle": "Thank you", "doneMsg": "We have received your request. Our team will contact you shortly to arrange a time.", "again": "Send another request"}, "why": {"eyebrow": "Why Veritas", "titleA": "Expert care.", "titleB": "Honest advice.", "items": [{"ico": "shield", "t": "DHA-licensed doctors", "d": "Titles and qualifications shown exactly as on each doctor's DHA licence."}, {"ico": "info", "t": "Clear information first", "d": "Benefits, risks and alternatives explained before you decide."}, {"ico": "doc", "t": "Written treatment plans", "d": "Your plan and its cost in writing before treatment starts. [confirm]"}, {"ico": "link", "t": "Three services, one clinic", "d": "Dental and medical aesthetic care, one booking route."}], "cta": "Book a Consultation", "photoAlt": "Consultation room at Veritas Clinic, Dubai", "aria": "Reasons to choose Veritas"}, "tech": {"eyebrow": "Technology", "title": {"before": "Precision you can", "script": "trust"}, "lede": "Digital tools for dental and aesthetic treatments help your doctor plan carefully and explain your options clearly. [Confirm the equipment the clinic uses]", "items": [{"ico": "scan", "t": "3D CBCT imaging", "d": "Low-dose 3D scans of the jaw and bone, so implants are planned accurately and safely."}, {"ico": "guide", "t": "Guided implant surgery", "d": "Implants planned on screen and placed with a custom surgical guide, for precise, gentle treatment."}, {"ico": "skin", "t": "Digital skin analysis", "d": "A detailed scan of texture, pigmentation and hydration, so your skin plan is built on real data."}, {"ico": "glow", "t": "Advanced aesthetic devices", "d": "Medical-grade microneedling and skin rejuvenation technology, used by doctors for natural, lasting results."}]}, "reviews": {"eyebrow": "Patient reviews", "title": {"before": "What our patients", "script": "say"}, "note": "Placeholder: real, verified patient reviews will appear here once the clinic opens.", "items": [{"q": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", "n": "[Patient name]", "t": "[Treatment]"}, {"q": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", "n": "[Patient name]", "t": "[Treatment]"}, {"q": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", "n": "[Patient name]", "t": "[Treatment]"}], "cta": "Read reviews on Google", "rating": "[Rating] · [Number] Google reviews"}}, "ar": {"meta": {"title": "عيادة فيريتاس دبي | زراعة الأسنان وتجميل الأسنان والطب التجميلي", "description": "عيادة فيريتاس في دبي — زراعة الأسنان المتقدمة وطب الأسنان التجميلي والطب التجميلي والعلاجات التجميلية، نخطط لها وفق ملامح وجهك وأهدافك."}, "lang": {"switchLabel": "English", "switchLang": "en", "switchAria": "التبديل إلى الإنجليزية"}, "clinic": {"name": "عيادة فيريتاس", "brandLine": "عيادة فيريتاس · دبي", "doctorName": "د. روا طاهر", "doctorRole": "المؤسس", "hours": "[الأيام · الساعات]", "address": "شارع جميرا، شارع أم سقيم، بجوار ماكدونالدز، مقابل مرسى العرب، دبي، الإمارات العربية المتحدة", "addressShort": "شارع جميرا، شارع أم سقيم", "landmark": "بجوار ماكدونالدز، مقابل مرسى العرب", "city": "دبي، الإمارات العربية المتحدة", "parking": "[معلومات المواقف]"}, "nav": {"home": "الرئيسية", "about": "من نحن", "treatments": "العلاجات", "approach": "نهجنا", "contact": "تواصل معنا", "location": "الموقع"}, "header": {"homeAria": "عيادة فيريتاس — الصفحة الرئيسية", "bookVisit": "احجز موعدًا", "menu": "القائمة", "close": "إغلاق", "menuAria": "قائمة الموقع", "navAria": "التنقل الرئيسي"}, "hero": {"eyebrow": "عيادة مرخّصة من هيئة الصحة بدبي · دبي", "title": {"before": "زراعة الأسنان،", "script": "طب الأسنان التجميلي", "after": "والرعاية التجميلية الطبية في دبي", "l1": "زراعة الأسنان، طب الأسنان", "l2": "التجميلي والرعاية التجميلية", "l1a": "زراعة الأسنان،", "l1s": "طب الأسنان", "l2s": "التجميلي", "l2b": "والرعاية التجميلية", "l3": "الطبية في دبي"}, "lede": "اكتشف رعاية متقدمة في طب الأسنان والتجميل،\nمصممة بعناية من أجلك.", "facts": ["أطباء مرخّصون من هيئة الصحة بدبي", "خطط علاج مكتوبة", "[اللغات المتحدث بها]"], "licenceLabel": "ترخيص هيئة الصحة بدبي", "licenceNo": "[رقم ترخيص المنشأة]", "viewTreatments": "تصفّح العلاجات", "photoAlt": "امرأة ببشرة صافية ومشرقة في وضعية جانبية أمام جدار بلون أخضر هادئ", "servicesAria": "خدماتنا", "marquee": ["زراعة الأسنان المتقدمة", "طب الأسنان التجميلي", "الطب التجميلي", "العلاجات التجميلية", "تصميم الابتسامة", "قشور البورسلين"]}, "about": {"eyebrow": "كلمة المؤسس", "title": {"before": "ثقة واحترافية في", "script": "الرعاية التجميلية", "after": ""}, "p1": "مرحبًا بكم في عيادة فيريتاس – شريككم الموثوق في زراعة الأسنان المتقدمة وطب الأسنان التجميلي والطب التجميلي والعلاجات التجميلية في دبي. نقدّم نهجًا شخصيًا ومبتكرًا تكون فيه سلامة كل مريض في المقام الأول، في عيادة حديثة صُمّمت لراحتكم.", "p2": "سواء كنتم تبحثون عن زراعة الأسنان أو تجميل الابتسامة أو علاجات تجميلية للوجه والبشرة، يعمل أخصائيونا معًا تحت سقف واحد. نجمع بين أحدث التقنيات واللمسة الشخصية لنقدّم نتائج طبيعية المظهر والرعاية التي تستحقونها.", "doctorAlt": "{name}، مؤسس عيادة فيريتاس", "galleryAria": "داخل العيادة", "showPhoto": "عرض الصورة: {alt}", "gallery": ["غرفة علاج الأسنان في عيادة فيريتاس", "الاستقبال في عيادة فيريتاس", "صالة انتظار المرضى في عيادة فيريتاس"]}, "treatments": {"eyebrow": "العلاجات", "title": {"before": "كيف يمكننا", "script": "مساعدتك؟", "after": ""}, "items": [{"title": "طب الأسنان التجميلي", "alt": "مريضة مبتسمة أثناء فحص الأسنان", "desc": "تصميم الابتسامة وقشور البورسلين والتبييض الاحترافي، بتخطيط رقمي يناسب ملامح وجهك لنتيجة طبيعية."}, {"title": "الطب التجميلي", "alt": "أخصائية ترتدي قفازات تجري علاج تعبئة الشفاه", "desc": "حقن تجميلية ومعززات للبشرة وعلاجات تجديدية بإشراف طبي، لنضارة طبيعية دون مبالغة."}, {"title": "زراعة الأسنان المتقدمة", "alt": "جرّاح زراعة أسنان يعالج مريضة، مع صورة أشعة للأسنان تظهر فيها زرعة على الشاشة", "desc": "زراعة أسنان موجّهة وإعادة تأهيل كامل للفم بتخطيط ثلاثي الأبعاد، لأسنان قوية وطبيعية تدوم."}, {"title": "تجديد البشرة", "alt": "عميلة تتلقى علاج الوخز بالإبر الدقيقة للبشرة"}, {"title": "التقويم الشفاف", "alt": "صورة مقرّبة لتقويم شفاف يُثبَّت على الأسنان الأمامية"}, {"title": "الجراحة", "alt": "جرّاح أسنان ومساعدته بملابس معقّمة يعالجان مريضًا"}], "explore": "اكتشف الآن", "kicker": "علاجاتنا", "headline": "مستوحاة من رغبة في إبراز", "headlineScript": "جمالك الطبيعي", "lede": "مجموعة مختارة من علاجات تجميل الأسنان والطب التجميلي وزراعة الأسنان المتقدمة، يُخطط لكل منها حولك بعد استشارة شخصية."}, "approach": {"eyebrow": "نهجنا", "title": {"before": "أربع خطوات،", "script": "دون استعجال", "after": ""}, "steps": [{"title": "نستمع", "body": "استشارة مريحة نتحدث فيها عمّا تودّ تغييره، مع تقييم شامل لأسنانك ووجهك وبشرتك."}, {"title": "نصمّم", "body": "صور ومسح رقمي ومعاينات رقمية، مع خيارات وتكاليف واضحة نتفق عليها قبل البدء بأي شيء."}, {"title": "نعالج", "body": "علاج دقيق وبأقل تدخّل ممكن يحترم ملامحك الطبيعية، وبوتيرة تشعر معها بالراحة."}, {"title": "نتابع", "body": "زيارات مراجعة وخطة رعاية شخصية وإرشادات منزلية بسيطة لتدوم نتائجك."}]}, "booking": {"eyebrow": "احجز موعدًا", "title": {"before": "احجز في", "script": "أربع", "after": "خطوات"}, "cta": "ابدأ الحجز", "stepLabel": "الخطوة {n}", "steps": [{"title": "اختر طبيبك", "body": "اختر العلاج، ثم الطبيب المتخصص فيه."}, {"title": "اختر اليوم والوقت", "body": "اطّلع على الأيام المتاحة لطبيبك واختر الوقت المناسب لك."}, {"title": "أدخل بياناتك", "body": "اسمك ورقم جوالك، في أقل من دقيقة."}, {"title": "تأكيد عبر واتساب", "body": "نرسل لك تأكيد الموعد وتذكيرًا قبل زيارتك."}], "note": "لا دفع عبر الإنترنت · الدفع في العيادة · إعادة الجدولة مجانية"}, "faq": {"eyebrow": "أسئلة شائعة", "titleLine1": "معلومات", "title": {"before": "", "script": "تهمّك", "after": ""}, "items": [{"q": "هل ستبدو النتائج طبيعية؟", "a": "نخطط لكل علاج وفق ملامح وجهك، ونناقشه معك أو نعرض عليك معاينة قبل البدء بأي شيء."}, {"q": "هل زراعة الأسنان حلّ طويل الأمد؟", "a": "صُمّمت زراعة الأسنان لتدوم. ومع العناية الجيدة بنظافة الفم والفحوص المنتظمة يمكن أن تخدمك لسنوات طويلة — وسيشرح لك الأخصائي ما يمكن توقعه في حالتك."}, {"q": "هل العلاجات مؤلمة؟", "a": "تُجرى إجراءات الأسنان تحت تخدير موضعي، وتُستخدم وسائل التخدير الموضعي للعلاجات التجميلية عند الحاجة. ولا يشعر معظم المرضى إلا بانزعاج خفيف ومؤقت."}, {"q": "هل أحتاج إلى استشارة أولًا؟", "a": "نعم. يبدأ كل علاج باستشارة لتقييم احتياجاتك ومناقشة الخيارات والاتفاق على الخطة والتكلفة."}, {"q": "كيف أدفع؟", "a": "يتم الدفع في الاستقبال يوم زيارتك. [خيارات التأمين / التقسيط]."}, {"q": "كم تستغرق زراعة الأسنان؟", "a": "تستغرق معظم الحالات من ثلاثة إلى ستة أشهر من وضع الزرعة حتى تركيب التاج النهائي، ريثما يلتئم العظم حولها. بعض المرضى يناسبهم تركيب أسنان مؤقتة في اليوم نفسه، وستوضح خطتك الجدول الزمني الدقيق."}, {"q": "كم تدوم نتائج الفيلر وحقن التجاعيد؟", "a": "تدوم حقن التجاعيد عادة من ثلاثة إلى أربعة أشهر، ويدوم الفيلر من ستة إلى ثمانية عشر شهرًا تقريبًا حسب المنطقة المعالجة والمنتج المستخدم."}, {"q": "هل هناك فترة نقاهة؟", "a": "معظم العلاجات التجميلية لا تحتاج إلى نقاهة تُذكر، مع احمرار أو تورم خفيف ليوم أو يومين. بعد جراحة الزراعة ننصح ببضعة أيام من الراحة، ونزودك بتعليمات واضحة للعناية."}, {"q": "هل أطباؤكم مرخصون؟", "a": "نعم. جميع أطبائنا وأخصائيينا مرخصون من هيئة الصحة بدبي ومدربون على العلاجات التي يقدمونها."}, {"q": "هل يمكنني الجمع بين علاجات الأسنان والتجميل؟", "a": "نعم. يعمل فريقا الأسنان والتجميل تحت سقف واحد، لذا يمكننا تخطيط علاجات ابتسامتك ووجهك معًا وجدولتها بالترتيب الصحيح."}]}, "contact": {"eyebrow": "تواصل معنا", "title": {"before": "ابدأ", "script": "بحوار", "after": ""}, "phone": "الهاتف", "email": "البريد الإلكتروني", "hours": "ساعات العمل", "callClinic": "اتصل بالعيادة", "callbackTitle": "اطلب معاودة الاتصال", "fullName": "الاسم الكامل", "namePlaceholder": "اسمك", "mobile": "رقم الجوال", "bestTime": "أفضل وقت للاتصال", "times": {"morning": {"label": "صباحًا", "phrase": "في الصباح"}, "afternoon": {"label": "بعد الظهر", "phrase": "بعد الظهر"}, "evening": {"label": "مساءً", "phrase": "في المساء"}}, "message": "رسالة (اختياري)", "messagePlaceholder": "مثال: أرغب في استشارة حول زراعة الأسنان أو علاجات البشرة", "consentBefore": "أوافق على التواصل معي وعلى", "privacy": "سياسة الخصوصية", "consentAfter": " الخاصة بالعيادة.", "submit": "اطلب معاودة الاتصال", "thanks": "شكرًا لك، {name}.", "willCall": "سنتواصل معك على {mobile} قريبًا.", "another": "إرسال طلب آخر", "errors": {"name": "أدخل اسمك الكامل لنعرف بمن نتصل.", "mobile": "أدخل رقم جوال إماراتي صحيح، مثل ‎050 123 4567‎ أو ‎+971 50 123 4567‎.", "consent": "يرجى تحديد المربع لنتمكن من التواصل معك.", "email": "أدخل بريدًا إلكترونيًا صحيحًا، مثل name@example.com."}, "emailLabel": "البريد الإلكتروني", "phoneLabel": "الهاتف", "treat": "العلاج المطلوب", "treatPh": "اختر العلاج", "consentShort": "أوافق على أن تتواصل معي العيادة.", "eyebrow2": "لا تعرف من أين تبدأ؟", "lede": "لا تحتاج إلى معرفة العلاج المناسب مسبقًا. احجز استشارة مريحة لمدة 30 دقيقة وسنرشدك.", "talk": "تحدّث مع فريقنا اليوم", "waAria": "راسلنا عبر واتساب", "callAria": "اتصل بالعيادة", "mailAria": "راسلنا عبر البريد الإلكتروني"}, "location": {"eyebrow": "الموقع", "title": {"before": "اعثر على", "script": "عيادتنا", "after": ""}, "directions": "احصل على الاتجاهات", "mapTag": "خريطة جوجل", "photoAlt": "مبنى عيادة فيريتاس عند الغروب", "address": "العنوان", "parking": "المواقف:"}, "footer": {"visit": "زورونا", "pages": "الصفحات", "contact": "تواصل", "appointments": "المواعيد", "navAria": "روابط التذييل", "copyright": "عيادة فيريتاس دبي", "privacy": "سياسة الخصوصية", "terms": "الشروط والأحكام"}, "aboutClinic": {"eyebrow": "عن عيادة فيريتاس", "title": {"before": "عيادة واحدة", "script": "لابتسامتك وبشرتك", "after": ""}, "p1": "تجمع عيادة فيريتاس بين زراعة الأسنان وطب الأسنان التجميلي والطب التجميلي في عيادة واحدة مرخّصة من هيئة الصحة بدبي في جميرا، دبي.", "p2": "يبدأ كل علاج باستشارة صادقة وخطة واضحة ومكتوبة. يشرح لك طبيبك الفوائد والمخاطر والبدائل، لتتخذ قرارك في الوقت الذي يناسبك.", "stats": [{"v": "3", "l": "خدمات تحت سقف واحد"}, {"v": "[N]", "l": "أطباء مرخّصون من هيئة الصحة بدبي"}, {"v": "[N]", "l": "لغات نتحدث بها"}], "cta": "المزيد عن فيريتاس", "ctaTreat": "عرض جميع العلاجات", "statsAria": "عيادة فيريتاس بالأرقام", "photoAlt": "الاستقبال في عيادة فيريتاس، دبي"}, "heroBook": {"title": "اطلب معاودة الاتصال", "note": "سيتواصل معك فريقنا لتحديد موعد يناسبك.", "name": "الاسم", "namePh": "اسمك الكامل", "email": "البريد الإلكتروني", "emailPh": "you@example.com", "phone": "الهاتف", "phonePh": "+971", "treat": "العلاج المطلوب", "treatPh": "اختر العلاج", "o1": "زراعة الأسنان المتقدمة", "o2": "طب الأسنان التجميلي", "o3": "الطب التجميلي", "o4": "لست متأكدًا بعد", "submit": "اطلب معاودة الاتصال", "legalA": "بإرسال النموذج، فإنك توافق على", "privacy": "سياسة الخصوصية", "legalB": ". يرجى عدم إدخال أي تفاصيل طبية في هذا النموذج.", "err": "يرجى إدخال اسمك وبريد إلكتروني صحيح ورقم هاتفك، والموافقة على التواصل.", "doneTitle": "شكرًا لك", "doneMsg": "استلمنا طلبك وسيتواصل معك فريقنا قريبًا لتحديد موعد.", "again": "إرسال طلب آخر"}, "why": {"eyebrow": "لماذا فيريتاس", "titleA": "رعاية خبيرة.", "titleB": "نصيحة صادقة.", "items": [{"ico": "shield", "t": "أطباء مرخّصون من هيئة الصحة بدبي", "d": "تُعرض الألقاب والمؤهلات تمامًا كما وردت في ترخيص كل طبيب من هيئة الصحة بدبي."}, {"ico": "info", "t": "المعلومات الواضحة أولًا", "d": "نشرح لك الفوائد والمخاطر والبدائل قبل أن تقرر."}, {"ico": "doc", "t": "خطط علاج مكتوبة", "d": "خطتك وتكلفتها مكتوبة قبل بدء العلاج. [للتأكيد]"}, {"ico": "link", "t": "ثلاث خدمات، عيادة واحدة", "d": "رعاية الأسنان والتجميل الطبي، بطريقة حجز واحدة."}], "cta": "احجز استشارة", "photoAlt": "غرفة الاستشارة في عيادة فيريتاس، دبي", "aria": "أسباب اختيار فيريتاس"}, "tech": {"eyebrow": "التقنيات", "title": {"before": "دقة", "script": "تثق بها"}, "lede": "تساعد الأدوات الرقمية لعلاجات الأسنان والتجميل طبيبك على التخطيط بعناية وشرح خياراتك بوضوح. [يرجى تأكيد الأجهزة المستخدمة في العيادة]", "items": [{"ico": "scan", "t": "التصوير ثلاثي الأبعاد CBCT", "d": "صور ثلاثية الأبعاد منخفضة الإشعاع للفك والعظم، لتخطيط الزراعة بدقة وأمان."}, {"ico": "guide", "t": "الزراعة الموجّهة", "d": "تُخطط الزرعات على الشاشة وتُوضع بدليل جراحي مخصّص، لعلاج دقيق ولطيف."}, {"ico": "skin", "t": "التحليل الرقمي للبشرة", "d": "فحص دقيق لملمس البشرة والتصبّغات والترطيب، لتُبنى خطة بشرتك على بيانات حقيقية."}, {"ico": "glow", "t": "أجهزة تجميل متقدمة", "d": "تقنيات طبية للوخز بالإبر الدقيقة وتجديد البشرة يستخدمها الأطباء لنتائج طبيعية تدوم."}]}, "reviews": {"eyebrow": "آراء المرضى", "title": {"before": "ماذا يقول", "script": "مرضانا"}, "note": "عنصر نائب: ستظهر هنا آراء حقيقية وموثّقة للمرضى بعد افتتاح العيادة.", "items": [{"q": "لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسينغ إيليت.", "n": "[اسم المريض]", "t": "[العلاج]"}, {"q": "لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسينغ إيليت.", "n": "[اسم المريض]", "t": "[العلاج]"}, {"q": "لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسينغ إيليت.", "n": "[اسم المريض]", "t": "[العلاج]"}], "cta": "اقرأ التقييمات على Google", "rating": "[التقييم] · [العدد] تقييم على Google"}}};
    return this._dict;
  }

  // About: reveal once when it scrolls into view (mask reveal on the photo, fade-up on the copy).
  _updateAclinic() {
    const el = document.getElementById('about');
    if (!el || !el.classList.contains('aclinic')) return;
    const vh = window.innerHeight || 800;
    const r = el.getBoundingClientRect();
    if (!el.classList.contains('is-in') && (vh > 1600 || r.top < vh * 0.78)) { el.classList.add('is-in'); this._lineReveal(el); }
  }

  // About: line-by-line text reveal. The heading and paragraphs are split into the lines you see on screen,
  // each line slides up in turn, then the original text is put back (so switching language still works).
  _lineReveal(root) {
    if (this._lrDone) return;
    this._lrDone = true;
    let reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (reduce) return;
    const desk = (window.innerWidth || 0) > 900;
    const base = desk ? 1000 : 120, step = desk ? 120 : 100;
    let k = 0;
    root.querySelectorAll('.aclinic__title, .aclinic__p').forEach((el) => {
      let lines = null;
      try { lines = this._measureLines(el); } catch (e) { lines = null; }
      if (!lines || !lines.length) return;
      const orig = Array.from(el.childNodes);
      const frag = document.createDocumentFragment();
      lines.forEach((ln) => {
        const o = document.createElement('span'); o.className = 'lr';
        const i = document.createElement('span'); i.className = 'lr__i';
        i.style.transitionDelay = (base + k++ * step) + 'ms';
        ln.forEach((n) => i.appendChild(n));
        o.appendChild(i); frag.appendChild(o);
      });
      el.textContent = '';
      el.appendChild(frag);
      el.classList.add('lr-on');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('lr-go')));
      setTimeout(() => {
        el.textContent = '';
        orig.forEach((n) => el.appendChild(n));
        el.classList.remove('lr-on', 'lr-go');
      }, base + k * step + 1300);
    });
  }

  // Groups the words of an element into its visual lines (by their position on screen).
  // Returns an array of lines, each an array of nodes (text, or a copy of an inline wrapper like the script span).
  _measureLines(el) {
    const toks = [];
    const walk = (node, wrap) => {
      node.childNodes.forEach((c) => {
        if (c.nodeType === 3) {
          let pos = 0;
          c.nodeValue.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            let top = null;
            if (/\S/.test(part)) {
              const rg = document.createRange();
              rg.setStart(c, pos); rg.setEnd(c, pos + part.length);
              const rects = rg.getClientRects();
              if (rects.length) top = rects[0].top;
            }
            toks.push({ text: part, wrap: wrap, top: top });
            pos += part.length;
          });
        } else if (c.nodeType === 1) {
          walk(c, wrap || c);
        }
      });
    };
    walk(el, null);
    const lines = [];
    let cur = null, curTop = null;
    toks.forEach((t) => {
      if (t.top !== null && (curTop === null || Math.abs(t.top - curTop) > 4)) {
        cur = []; lines.push(cur); curTop = t.top;
      }
      if (!cur) { cur = []; lines.push(cur); }
      cur.push(t);
    });
    return lines.map((ln) => {
      const out = [];
      let last = null, lastWrap;
      ln.forEach((t) => {
        if (t.wrap) {
          if (last && lastWrap === t.wrap) { last.appendChild(document.createTextNode(t.text)); }
          else { last = t.wrap.cloneNode(false); last.appendChild(document.createTextNode(t.text)); out.push(last); lastWrap = t.wrap; }
        } else {
          out.push(document.createTextNode(t.text)); last = null; lastWrap = null;
        }
      });
      return out;
    });
  }

  // Technology (touch/phone): focus the card nearest the middle of the screen.
  _focusTech() {
    if (this._techIO || typeof IntersectionObserver === 'undefined') return;
    this._techIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => en.target.classList.toggle('is-focus', en.isIntersecting));
    }, { rootMargin: '-38% 0px -38% 0px', threshold: 0 });
    document.querySelectorAll('.tech__item').forEach((el) => this._techIO.observe(el));
  }

  // Why Veritas (tablet/phone): reveal each block as it scrolls into view.
  // Uses an IntersectionObserver so it also works when the page scrolls inside a frame (canvas phone boards).
  _revealWhy() {
    const vh = window.innerHeight || 800;
    if (!this._whyIO && typeof IntersectionObserver !== 'undefined') {
      this._whyIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); this._whyIO.unobserve(en.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    }
    document.querySelectorAll('.why .rv:not(.is-in)').forEach((el) => {
      if (vh > 1600) { el.classList.add('is-in'); return; }
      if (this._whyIO) { if (!el._whyObs) { el._whyObs = true; this._whyIO.observe(el); } }
      else if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add('is-in');
    });
  }

  // Treatments: slide the gold indicator under the active tab.
  _moveTabInd() {
    const bar = document.querySelector('.ttabs__bar');
    if (!bar) return;
    const act = bar.querySelector('.ttabs__tab.is-active'), ind = bar.querySelector('.ttabs__ind');
    if (!act || !ind) return;
    ind.style.width = Math.max(0, act.offsetWidth - 36) + 'px';
    ind.style.transform = 'translateX(' + (act.offsetLeft + 18) + 'px)';
    ind.style.opacity = '1';
  }

  // Treatments (desktop): change the sticky picture as each treatment scrolls past the middle of the screen.

  // Treatments: as the page scrolls, the three departments slide in horizontally (implantology → aesthetic → medical).
  _updateTts() {
    return;
    const el = document.querySelector('.ttabs');
    if (!el) return;
    const vh = window.innerHeight || 800, vw = window.innerWidth || 1024;
    if (vw <= 900 || vh > 1600) return;
    if (this._ttLock && Date.now() < this._ttLock) return;
    const r = el.getBoundingClientRect();
    const total = Math.max(1, r.height - vh * 0.85);
    const p = Math.max(0, Math.min(0.999, -r.top / total));
    const keys = ['imp', 'aes', 'med'];
    const k = keys[Math.min(2, Math.floor(p * 3))];
    const st = this.state || {};
    const cur = st.trTab || 'imp';
    if (k !== cur) {
      const dir = keys.indexOf(k) > keys.indexOf(cur) ? 'next' : 'prev';
      this.setState({ trTab: k, trIdx: 0, tsIdx: 0, trDir: dir, trAnim: ((st.trAnim | 0) + 1) % 2 });
      setTimeout(() => this._moveTabInd(), 20); setTimeout(() => this._moveTabInd(), 140);
    }
  }

  _ttGoTo(i) {
    const el = document.querySelector('.ttabs');
    const vw = window.innerWidth || 1024, vh = window.innerHeight || 800;
    if (!el || vw <= 900 || vh > 1600) return false;
    const top = el.getBoundingClientRect().top + (window.scrollY || 0);
    const total = Math.max(1, el.offsetHeight - vh * 0.85);
    this._ttLock = Date.now() + 900;
    window.scrollTo({ top: top + total * (i / 3 + 0.02), behavior: 'smooth' });
    return true;
  }

  // Our clinic (desktop/tablet): section pins while scrolling, stepping through every photo once, then releases.
  _clinicPinned() {
    const vw = window.innerWidth || 1024, vh = window.innerHeight || 800;
    return vw > 700 && vh <= 1600;
  }
  _updateClinicPin() {
    if (!this._clinicPinned()) return;
    const tr = document.querySelector('#clinic .cstick');
    if (!tr) return;
    const r = tr.getBoundingClientRect(), vh = window.innerHeight || 800;
    const total = Math.max(1, r.height - vh);
    const p = Math.max(0, Math.min(0.999, -r.top / total));
    const idx = Math.floor(p * 7);
    if (idx !== ((this.state && this.state.cfIdx) || 0)) { this._cfHold = Date.now(); this.setState({ cfIdx: idx }); }
  }

  componentDidUpdate() {
    if (this._revealWhy) setTimeout(() => this._revealWhy(), 30);
    this._moveTabInd();
  }

  componentDidMount() {
    // Our clinic carousel: moves to the next photo every few seconds, forever (set up first so nothing below can stop it).
    // With Reduce Motion on (common on iPhone) it still moves, just half as often.
    this._cfTick = 0;
    this._cfTimer = setInterval(() => {
      this._cfTick++;
      if (this._clinicPinned && this._clinicPinned()) return;
      // Only rotate while the section is on screen; off screen it rests on the reception photo, so visitors always start there.
      const cs = document.getElementById('clinic');
      if (cs && (window.innerHeight || 0) <= 1600) {
        const r = cs.getBoundingClientRect(), vh = window.innerHeight || 800;
        if (r.bottom < 0 || r.top > vh * 0.75) { if (((this.state && this.state.cfIdx) || 0) !== 0) this.setState({ cfIdx: 0 }); this._cfHold = Date.now(); return; }
      }
      if (this._cfPaused) return;
      if (Date.now() - (this._cfHold || 0) < 2000) return;
      let rm = false;
      try { rm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
      if (rm && this._cfTick % 2) return;
      this.setState({ cfIdx: (((this.state && this.state.cfIdx) || 0) + 1) % 7 });
    }, 1400);
    // Remember the last touch, so taps are never mistaken for mouse hovers (some Android phones claim to support hover)
    this._onAnyTouch = () => { this._touchAt = Date.now(); };
    window.addEventListener('touchstart', this._onAnyTouch, { passive: true, capture: true });
    this._onScroll = () => {
      const s = (window.scrollY || 0) > 40;
      if (s !== !!(this.state && this.state.scrolled)) this.setState({ scrolled: s });
      this._updateReveal();
      this._updateTeam();
      this._updateAm();
      this._updateAclinic();
      this._revealWhy();
      this._updateTts();
      this._updateClinicPin();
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
    try { const ac = document.getElementById('about'); if (ac && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) ac.classList.add('lr-ready'); } catch (e) {}
    setTimeout(() => { this._updateAclinic(); this._revealWhy(); this._focusTech(); }, 120);
    this._onAcResize = () => { this._updateAclinic(); this._moveTabInd(); };
    setTimeout(() => this._moveTabInd(), 60);
    setTimeout(() => this._moveTabInd(), 900);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this._moveTabInd());
    window.addEventListener('resize', this._onAcResize);
    // Desktop: while the doctors row is pinned, each scroll gesture moves exactly one doctor;
    // after the last doctor the page carries on to the Approach section.
    this._onTeamWheel = (e) => {
      const el = this._teamEl;
      if (!el || e.ctrlKey) return;
      const vw = window.innerWidth || 1024, vh = window.innerHeight || 800;
      if (vw <= 1000 || vh > 1600) return;
      const r = el.getBoundingClientRect(), total = r.height - vh;
      if (total <= 0 || r.top > 2 || r.bottom < vh - 2) return;
      const dy = e.deltaY;
      if (Math.abs(dy) < 1) return;
      const n = 4;
      const cur = Math.min(n - 1, Math.floor(Math.min(0.9999, Math.max(0, -r.top / total)) * n));
      const next = cur + (dy > 0 ? 1 : -1);
      if (next < 0 || next >= n) return;
      e.preventDefault();
      const now = Date.now(), gap = now - (this._wheelPrev || 0);
      this._wheelPrev = now;
      if (gap > 160) this._gestureUsed = false;
      if (this._gestureUsed || now - (this._teamWheelAt || 0) < 650) return;
      this._gestureUsed = true;
      this._teamWheelAt = now;
      const top = r.top + (window.scrollY || 0);
      try { window.scrollTo({ top: top + total * (next + 0.1) / n, behavior: 'smooth' }); } catch (err) { window.scrollTo(0, top + total * (next + 0.1) / n); }
    };
    window.addEventListener('wheel', this._onTeamWheel, { passive: false });
    // Tall canvas frames cannot scroll the sticky doctors row, so there it steps on a timer.
    this._teamTimer = setInterval(() => {
      if ((window.innerHeight || 0) <= 1600 || (window.innerWidth || 1024) <= 1000) return;
      if (Date.now() - (this._teamPicked || 0) < 6000) return;
      const n = 4, cur = (this.state && typeof this.state.teamIdx === 'number') ? this.state.teamIdx : 0;
      this.setState({ teamIdx: (cur + 1) % n });
    }, 2600);
    this._revealTimer = setTimeout(() => this.setState({ revealed: true }), 250);
    this._onRevealResize = () => { this._updateReveal(); this._updateTeam(); this._pileSteps(); this._updateAm(); };
    // Tall canvas frames: the approach split steps on a timer instead of scrolling
    this._amTimer = setInterval(() => {
      const el = this._amEl;
      if (!el || (window.innerHeight || 0) <= 1600 || (window.innerWidth || 1024) <= 900) return;
      el.classList.add('am--timed');
      const next = ((((this.state && this.state.amIdx) || 0) + 1) % 4);
      this._amPaint(next, true);
    }, 3000);
    window.addEventListener('resize', this._onRevealResize);
    setTimeout(() => this._updateReveal(), 50);
    this._runIntro();
    // In the design canvas the artboard is mounted before you press Play, so replay
    // the intro when the frame is opened full-window (a big size change) or re-shown.
    this._lastSize = [window.innerWidth, window.innerHeight];
    this._onResize = () => {
      const [w, h] = this._lastSize;
      const W = window.innerWidth, H = window.innerHeight;
      this._lastSize = [W, H];
      // On the real website the intro plays once, on load. Only inside the design canvas
      // (the page sits in a frame) is it replayed when you press Play or come back.
      if (this._inCanvas() && (Math.abs(W - w) > 150 || Math.abs(H - h) > 150)) this._replayIntro();
    };
    this._onVis = () => { if (this._inCanvas() && document.visibilityState === 'visible') this._replayIntro(); };
    window.addEventListener('resize', this._onResize);
    document.addEventListener('visibilitychange', this._onVis);
    this._startAuto();
  }

  componentWillUnmount() {
    if (this._whyIO) this._whyIO.disconnect();
    if (this._techIO) this._techIO.disconnect();
    window.removeEventListener('resize', this._onAcResize);
    window.removeEventListener('scroll', this._onScroll);
    document.removeEventListener('pointerdown', this._onDocDown, true);
    document.removeEventListener('keydown', this._onKey);
    window.removeEventListener('resize', this._onRevealResize);
    if (this._io) this._io.disconnect();
    if (this._ruleIO) this._ruleIO.disconnect();
    clearTimeout(this._revealTimer);
    (this._introTimers || []).forEach(clearTimeout);
    clearTimeout(this._replayT);
    window.removeEventListener('resize', this._onResize);
    document.removeEventListener('visibilitychange', this._onVis);
    clearInterval(this._auto);
    clearInterval(this._teamTimer);
    clearInterval(this._cfTimer);
    clearInterval(this._amTimer);
    window.removeEventListener('touchstart', this._onAnyTouch, { capture: true });
    if (this._amKey) window.removeEventListener('keydown', this._amKey);
    if (this._stepsIO) this._stepsIO.disconnect();
    if (this._tgIO) this._tgIO.disconnect();
    window.removeEventListener('wheel', this._onTeamWheel);
    if (this._teamRow && this._onTeamRow) this._teamRow.removeEventListener('scroll', this._onTeamRow);
  }

  // Doctors row: page scroll through the tall section picks the active card (desktop)
  // Desktop approach: scroll position through the pinned split → which photo shows and which step's text is up
  _updateAm() {
    const el = this._amEl;
    if (!el) return;
    const vw = window.innerWidth || 1024, vh = window.innerHeight || 800;
    if (vw <= 900 || vh > 1600) return;
    const r = el.getBoundingClientRect(), total = r.height - vh;
    if (total <= 0) return;
    const p = Math.min(1, Math.max(0, -r.top / total));
    this._amPaint(p * 3, false);
  }

  _amPaint(pos, snap) {
    const el = this._amEl;
    if (!el) return;
    const imgs = el.querySelectorAll('.am__img');
    for (let k = 1; k < imgs.length; k++) {
      const o = Math.round(pos) >= k ? 1 : 0;
      imgs[k].style.opacity = o.toFixed(3);
      imgs[k].style.transform = 'scale(' + (1.08 - 0.08 * o).toFixed(4) + ')';
    }
    const i = Math.max(0, Math.min(3, Math.round(pos)));
    if (i !== ((this.state && this.state.amIdx) || 0)) this.setState({ amIdx: i });
  }

  _teamStep(d) {
    const n = 4;
    const cur = (this.state && this.state.teamIdx) | 0;
    const i = (cur + d + n) % n;
    this.setState({ teamIdx: i });
    const row = this._teamRow;
    if (row && (window.innerWidth || 1024) <= 1000 && row.children[i]) {
      row.scrollTo({ left: row.children[i].offsetLeft - row.offsetLeft, behavior: 'smooth' });
    }
  }

  _updateTeam() {
    const el = this._teamEl;
    if (!el) return;
    const vh = window.innerHeight || 800;
    if ((window.innerWidth || 1024) <= 1000) {
      if (!this._stackRaf) this._stackRaf = requestAnimationFrame(() => { this._stackRaf = 0; this._updateStack(); });
      return;
    }
    return;
    if (vh > 1600) return;
    const r = el.getBoundingClientRect();
    const total = r.height - vh;
    if (total <= 0) return;
    const p = Math.min(0.9999, Math.max(0, -r.top / total));
    const i = Math.floor(p * 4);
    if (i !== (this.state && this.state.teamIdx)) this.setState({ teamIdx: i });
  }

  // Phones: each approach card's offset back to the first card, so the pile sits on top of card 1
  _pileSteps() {
    const el = this._stepsEl;
    if (!el) return;
    const cards = el.querySelectorAll('.step');
    if (!cards.length) return;
    const top0 = cards[0].offsetTop;
    for (let k = 0; k < cards.length; k++) {
      cards[k].style.setProperty('--pile-y', (top0 - cards[k].offsetTop + k * 10) + 'px');
      cards[k].style.setProperty('--i', String(k));
    }
  }

  // Phones: as the next card slides up over a stuck card, the one underneath eases back and dims
  _updateStack() {
    const row = this._teamRow;
    if (!row) return;
    const cards = row.querySelectorAll('.tm');
    for (let k = 0; k < cards.length; k++) {
      const c = cards[k], n = cards[k + 1];
      let p = 0;
      if (n) {
        const cr = c.getBoundingClientRect(), nr = n.getBoundingClientRect();
        p = Math.min(1, Math.max(0, 1 - (nr.top - cr.top) / (cr.height || 1)));
      }
      c.style.setProperty('--sp', p.toFixed(3));
    }
  }

  // Opening intro: oval opens, lettering rises, gold line draws, then the curtain lifts
  // and the logo glides into the header (timings match SplashIntro.vue)
  _runIntro() {
    if (this.props.showIntro === false) { this.setState({ intro: 'done' }); return; }
    // The intro plays once per visit: after it has played, it is remembered for this browser tab
    // session, so reloading, coming back to the tab or returning to the homepage skips it.
    let seen = false;
    try { seen = window.sessionStorage.getItem('veritasIntroSeen') === '1'; } catch (e) {}
    // fallback for frames where storage is blocked (e.g. the design canvas)
    try { if (window.__veritasIntroSeen) seen = true; } catch (e) {}
    if (seen) { (this._introTimers || []).forEach(clearTimeout); this.setState({ intro: 'done' }); return; }
    (this._introTimers || []).forEach(clearTimeout);
    this._introTimers = [];
    this._introAt = Date.now();
    const run = (this._introRun = (this._introRun || 0) + 1);
    if (this._splashEl) ['--dx', '--dy', '--s'].forEach((k) => this._splashEl.style.removeProperty(k));
    this.setState({ intro: 'wait' });
    const later = (fn, ms) => this._introTimers.push(setTimeout(() => { if (run === this._introRun) fn(); }, ms));
    const go = () => {
      if (run !== this._introRun) return;
      if (this._introGo === run) return;
      this._introGo = run;
      this.setState({ intro: 'ready' });
      later(() => {
        const el = this._splashEl, target = this._headerLogoEl;
        if (el && target) {
          const a = el.getBoundingClientRect(), b = target.getBoundingClientRect();
          const dx = b.left + b.width / 2 - (a.left + a.width / 2);
          const dy = b.top + b.height / 2 - (a.top + a.height / 2);
          el.style.setProperty('--dx', dx + 'px');
          el.style.setProperty('--dy', dy + 'px');
          el.style.setProperty('--s', String(a.height ? b.height / a.height : 1));
        }
        this.setState({ intro: 'leaving' });
        later(() => {
          this.setState({ intro: 'done' });
          try { window.sessionStorage.setItem('veritasIntroSeen', '1'); } catch (e) {}
          try { window.__veritasIntroSeen = true; } catch (e) {}
        }, 740);
      }, 1200);
    };
    later(go, 1400);
    try {
      Promise.race([document.fonts ? document.fonts.load('100px Marcellus') : Promise.resolve(), new Promise((r) => setTimeout(r, 1200))]).then(go, go);
    } catch (e) { go(); }
  }

  _inCanvas() {
    try { return window.self !== window.top; } catch (e) { return true; }
  }

  _replayIntro() {
    if (this.props.showIntro === false) return;
    if (Date.now() - (this._introAt || 0) < 4000) return;
    clearTimeout(this._replayT);
    this._replayT = setTimeout(() => { window.scrollTo(0, 0); this._runIntro(); }, 120);
  }

  // Statement under the hero: words light up one by one as it scrolls through the screen
  _updateReveal() {
    const el = this._manifestoEl;
    if (!el) return;
    const vh = window.innerHeight || 800;
    // In the design canvas the frame can be the whole page tall (no inner scrolling);
    // there the IntersectionObserver below drives the reveal from the canvas's own scroll.
    if (vh > 1600) return;
    const r = el.getBoundingClientRect();
    // On phones the words stay dim until the paragraph is well into view, then fill in as you keep scrolling
    const phone = (window.innerWidth || 1024) <= 700;
    const start = vh * (phone ? 0.7 : 0.85), end = vh * (phone ? 0.25 : 0.4);
    const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
    if (p !== (this.state && this.state.revealP)) this.setState({ revealP: p });
  }

  _startAuto() {
    clearInterval(this._auto);
    this._auto = setInterval(() => {
      const f = (this.state && this.state.front) || 0;
      this.setState({ front: (f + 1) % 3 });
    }, 3500);
  }

  _fmt(s, vars) {
    return String(s).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
  }

  renderVals() {
    const st = this.state || {};
    const lang = st.lang || this.props.language || 'en';
    const t = this.dict()[lang];
    const hdBase = '';
    const hdTxt = lang === 'ar'
      ? { clinicLbl: 'العيادة:', waLbl: 'واتساب:', area: 'جميرا، دبي', hours: '[ساعات العمل]', home: 'الرئيسية', treat: 'علاجاتنا', allTreat: 'عرض كل العلاجات', docs: 'أطباؤنا', about: 'من نحن', contact: 'تواصل معنا', imp: 'زراعة الأسنان', aes: 'طب الأسنان التجميلي', med: 'الطب التجميلي', book: 'احجز استشارة', licK: 'ترخيص هيئة الصحة بدبي', licV: '[رقم ترخيص المنشأة]', bk: { title: 'احجز استشارة', lede: 'اترك بياناتك وسيتواصل معك فريقنا لتحديد موعد زيارتك.', name: 'الاسم الكامل', namePh: 'اسمك الكامل', email: 'البريد الإلكتروني', phone: 'الهاتف', treatPh: 'اختر العلاج', mobile: 'رقم الجوال', time: 'أفضل وقت للاتصال', t0: 'صباحًا', t1: 'بعد الظهر', t2: 'مساءً', treat: 'العلاج المطلوب', o0: 'لست متأكدًا بعد', o1: 'زراعة الأسنان المتقدمة', o2: 'طب الأسنان التجميلي', o3: 'الطب التجميلي', msg: 'رسالة (اختياري)', msgPh: 'أخبرنا باختصار بما تود مناقشته', consent: 'أوافق على أن تتواصل معي العيادة.', submit: 'اطلب الاستشارة', close: 'إغلاق', err: 'يرجى إدخال اسمك الكامل وبريد إلكتروني صحيح ورقم هاتفك، والموافقة على التواصل.', doneTitle: 'شكرًا لك', doneMsg: 'استلمنا طلبك وسيتصل بك فريقنا قريبًا.', again: 'إرسال طلب آخر' }, m: { imp: { t: 'زراعة الأسنان المتقدمة', i0: 'زراعة سن واحد', i1: 'زراعة عدة أسنان', i2: 'حلول الفك الكامل' , L: ["زراعة الأسنان", "زراعة سن واحد", "زراعة الأسنان للفم بالكامل", "زراعة الأسنان بتقنية All-on-4", "زراعة الأسنان بتقنية All-on-6", "زراعة الأسنان في نفس اليوم", "ترقيع العظم", "رفع الجيب الأنفي", "أطقم الأسنان المثبتة على الزرعات", "زرعات الأسنان المصغّرة", "جراحة الزراعة الموجّهة", "مراجعة الزرعات وإصلاحها"] }, aes: { t: 'طب الأسنان التجميلي', i0: 'القشور التجميلية (الفينير)', i1: 'تبييض الأسنان', i2: 'التقويم الشفاف' , L: ["قشور البورسلين", "قشور الكومبوزيت", "تبييض الأسنان", "تجميل الابتسامة", "تصميم الابتسامة الرقمي", "التقويم الشفاف", "علاج الابتسامة اللثوية", "تيجان الأسنان", "الحشوات بلون الأسنان"] }, med: { t: 'الطب التجميلي', i0: 'حقن مكافحة التجاعيد', i1: 'الفيلر', i2: 'معززات البشرة' , L: ["البوتوكس", "الفيلر", "فيلر الشفاه", "معززات البشرة", "علاج الوجه بالبلازما (PRP)", "التقشير الكيميائي", "الوخز بالإبر الدقيقة", "هيدرافيشل", "علاج حب الشباب", "علاج التصبّغات"] } } }
      : { clinicLbl: 'Clinic:', waLbl: 'WhatsApp:', area: 'Jumeirah, Dubai', hours: '[Opening hours]', home: 'Home', treat: 'Our Treatment', allTreat: 'View all treatments', docs: 'Our Doctors', about: 'About Us', contact: 'Contact', imp: 'Implantology', aes: 'Aesthetic dentistry', med: 'Medical aesthetics', book: 'Book a Consultation', licK: 'DHA licence', licV: '[Facility licence no.]', bk: { title: 'Book a consultation', lede: 'Leave your details and our team will call you back to arrange your visit.', name: 'Full name', namePh: 'Your full name', email: 'Email', phone: 'Phone', treatPh: 'Choose a treatment', mobile: 'Mobile number', time: 'Best time to call', t0: 'Morning', t1: 'Afternoon', t2: 'Evening', treat: 'Treatment of interest', o0: 'Not sure yet', o1: 'Advanced Implantology', o2: 'Aesthetic Dentistry', o3: 'Medical Aesthetics', msg: 'Message (optional)', msgPh: 'Tell us briefly what you would like to discuss', consent: 'I agree to be contacted by the clinic.', submit: 'Request consultation', close: 'Close', err: 'Please add your full name, a valid email and phone number, and tick the box to agree to be contacted.', doneTitle: 'Thank you', doneMsg: 'We have received your request. Our team will call you shortly.', again: 'Send another request' }, m: { imp: { t: 'Advanced Implantology', i0: 'Single implants', i1: 'Multiple implants', i2: 'Full-arch options' , L: ["Dental Implants", "Single Tooth Implant", "Full Mouth Dental Implants", "All-on-4 Dental Implants", "All-on-6 Dental Implants", "Same-Day Dental Implants", "Bone Grafting", "Sinus Lift", "Implant-Supported Dentures", "Mini Dental Implants", "Guided Implant Surgery", "Implant Revision and Repair"] }, aes: { t: 'Aesthetic Dentistry', i0: 'Veneers', i1: 'Teeth whitening', i2: 'Clear aligners' , L: ["Porcelain Veneers", "Composite Veneers", "Teeth Whitening", "Smile Makeover", "Digital Smile Design", "Clear Aligners", "Gummy Smile Treatment", "Dental Crowns", "Tooth-Coloured Fillings"] }, med: { t: 'Medical Aesthetics', i0: 'Anti-wrinkle injections', i1: 'Dermal fillers', i2: 'Skin boosters' , L: ["Botox", "Dermal Fillers", "Lip Fillers", "Skin Boosters", "PRP Facial", "Chemical Peels", "Microneedling", "HydraFacial", "Acne Treatment", "Pigmentation Treatment"] } } };
    const hdAct = st.navActive || 'home';
    const hd = Object.assign({ login: lang === 'ar' ? 'تسجيل الدخول' : 'Log in' }, {}, hdTxt, {
      hHome: hdBase || '#top', hTreat: hdBase + '#treatments', hAbout: '/about', hContact: '/contact',
      cHome: hdAct === 'home' ? 'is-active' : '', cTreat: hdAct === 'treat' ? 'is-active' : '', cDocs: hdAct === 'docs' ? 'is-active' : '', cAbout: hdAct === 'about' ? 'is-active' : '', cContact: hdAct === 'contact' ? 'is-active' : '',
      ddCls: st.ddOpen ? 'is-open' : '', scrimCls: (st.ddOpen || st.mOpen) ? 'is-open' : '', mCls: st.mOpen ? 'is-open' : '', mExp: st.mOpen ? 'true' : 'false', mLabel: st.mOpen ? t.header.close : t.header.menu, mTCls: st.mT ? 'is-open' : '', mTExp: st.mT ? 'true' : 'false', mImpCls: st.mSub === 'imp' ? 'is-open' : '', mImpExp: st.mSub === 'imp' ? 'true' : 'false', mAesCls: st.mSub === 'aes' ? 'is-open' : '', mAesExp: st.mSub === 'aes' ? 'true' : 'false', mMedCls: st.mSub === 'med' ? 'is-open' : '', mMedExp: st.mSub === 'med' ? 'true' : 'false', bkCls: st.bkOpen ? 'is-open' : '', bkForm: !st.bkSent, bkSent: !!st.bkSent, bkErr: !!st.bkErr, ddExp: st.ddOpen ? 'true' : 'false', cImp: '', cAes: '', cMed: ''
    });
    hd.aesL = ((hd.m && hd.m.aes && hd.m.aes.L) || []).map((l, i) => ({ l: l, h: i === 0 ? '/porcelain-veneers' : (i === 2 ? '/teeth-whitening' : (i === 5 ? '/clear-aligners' : '/aesthetic-dentistry' + '#included')) }));
    hd.medL = ((hd.m && hd.m.med && hd.m.med.L) || []).map((l, i) => ({ l: l, h: i === 0 ? '/botox' : (i === 1 ? '/dermal-fillers' : (i === 3 ? '/skin-boosters' : '/medical-aesthetics' + '#included')) }));
    hd.impL = ((hd.m && hd.m.imp && hd.m.imp.L) || []).map((l, i) => ({ l: l, h: i === 0 ? '/dental-implants' : (i === 2 ? '/full-mouth-dental-implants' : (i === 5 ? '/same-day-dental-implants' : '/advanced-implantology' + '#included')) }));
    ['impL','aesL','medL'].forEach((k) => { hd[k] = (hd[k] || []).filter((x) => x.h.indexOf('#included') < 0); });
    const menuOpen = typeof st.menuOpen === 'boolean' ? st.menuOpen : !!this.props.showMenuOpen;
    const front = st.front || 0;
    const revealed = !!st.revealed;
    const err = st.err || { name: false, mobile: false, consent: false };
    if (!this._form) this._form = { name: '', mobile: '', time: 'morning', consent: false };
    const form = this._form;
    const active = st.active;
    const openFaq = st.openFaq || [3, 4];

    const validators = {
      name: () => form.name.trim().length < 2,
      mobile: () => !/^(?:00971|971|0)?5[024568]\d{7}$/.test(String(form.mobile.trim()).replace(/\D/g, '')),
      consent: () => !form.consent
    };
    const setErr = (k, v) => this.setState({ err: Object.assign({}, (this.state && this.state.err) || err, { [k]: v }) });

    const hrefs = ['#top', '#about', '#treatments', '#approach', '#contact', '#location'];
    const keys = ['home', 'about', 'treatments', 'approach', 'contact', 'location'];
    const navItems = keys.map((k, i) => ({ href: hrefs[i], label: t.nav[k], num: '0' + (i + 1) }));

    const gsrc = ['/assets/images/clinic-implant-room-3d.webp', '/assets/images/clinic-reception-side-3d.webp', '/assets/images/clinic-lounge-arch-3d.webp'];
    const slot = (i) => { const d = (i - front + 3) % 3; return d === 0 ? 'is-front' : d === 1 ? 'is-right' : 'is-left'; };
    const show = (i) => { this.setState({ front: i }); this._startAuto(); };
    const gallery = gsrc.map((src, i) => ({
      src: src,
      alt: t.about.gallery[i],
      label: this._fmt(t.about.showPhoto, { alt: t.about.gallery[i] }),
      cls: slot(i),
      pressed: slot(i) === 'is-front' ? 'true' : 'false',
      delay: revealed ? '0ms' : (i * 90) + 'ms',
      show: () => show(i)
    }));

    const timgs = [
      ['/assets/images/treatment-aesthetic.webp', 'center'], ['/assets/images/treatment-medical-aesthetics.webp', '60% 40%'], ['/assets/images/treatment-implantology.webp', '40% 45%'],
      ['/assets/images/treatment-skin-rejuvenation.webp', '55% 40%'], ['/assets/images/treatment-invisible-braces.webp', 'center'], ['/assets/images/treatment-surgery.webp', 'center 25%']
    ];
    const treatments = timgs.slice(0, 3).map((p, i) => ({
      src: p[0], pos: p[1], title: t.treatments.items[i].title, alt: t.treatments.items[i].alt,
      desc: t.treatments.items[i].desc || '', num: '0' + (i + 1),
      href: ['/aesthetic-dentistry', '/medical-aesthetics', '/advanced-implantology'][i],
      cls: (active === i ? 'is-active' : '') + ((st.tSeen || [])[i] ? ' is-seen' : ''),
      toggle: () => this.setState({ active: active === i ? null : i })
    }));

    const bookingSteps = t.booking.steps.map((s, i) => ({
      label: this._fmt(t.booking.stepLabel, { n: i + 1 }), n: '0' + (i + 1), title: s.title, body: s.body,
      img: '',
      pos: ['55% 50%', '45% 50%', '50% 35%'][i],
      alt: (lang === 'ar' ? ['جناح أسنان بجدار خشبي منحني في عيادة فيريتاس', 'غرفة علاج أسنان في عيادة فيريتاس', 'مريضة مسترخية أثناء علاج للبشرة'] : ['A dental suite with a curved wood wall at Veritas', 'A dental treatment room at Veritas', 'Relaxed patient during a skin treatment'])[i]
    }));

    const faqs = t.faq.items.map((f, i) => {
      const isOpen = openFaq.indexOf(i) !== -1;
      return {
        q: f.q, a: f.a, qid: 'faq-q-' + i, aid: 'faq-a-' + i,
        expanded: isOpen ? 'true' : 'false', openCls: isOpen ? 'is-open' : '',
        toggle: () => this.setState({ openFaq: isOpen ? openFaq.filter((x) => x !== i) : openFaq.concat([i]) })
      };
    });

    if (!this._videoRef) {
      this._videoRef = (el) => {
        if (!el) return;
        el.muted = true; el.defaultMuted = true;
        el.setAttribute('muted', ''); el.setAttribute('playsinline', '');
        const p = el.play && el.play();
        if (p && p.catch) p.catch(() => {});
      };
    }

    const firstName = (form.name.trim().split(' ')[0]) || '';
    const timeKey = st.submittedTime || form.time;

    return {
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
      lang: lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      headerCls: st.scrolled ? 'header--solid' : '',
      menuCls: menuOpen ? 'is-open' : '',
      menuExpanded: menuOpen ? 'true' : 'false',
      openMenu: () => this.setState({ menuOpen: true }),
      closeMenu: () => this.setState({ menuOpen: false }),
      toForm: (e) => { const el = document.getElementById('contact'); if (el) { if (e) e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); const i = el.querySelector('input'); if (i) setTimeout(() => { try { i.focus({ preventScroll: true }); } catch (x) {} }, 600); } },
      openBook: (e) => { if (e && e.preventDefault) e.preventDefault(); try { window.location.href = (document.documentElement.lang === 'ar' ? '/ar/booking' : '/booking'); } catch (x) {} return; if ((window.innerWidth || 0) > 1024 && !(e && e.currentTarget && e.currentTarget.getAttribute && e.currentTarget.getAttribute('data-drawer') === '1')) { const sec = document.getElementById('contact'); if (sec) { this.setState({ ddOpen: false, mOpen: false }); sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => { const n = document.getElementById('cb-name'); if (n) { try { n.focus({ preventScroll: true }); } catch (x) {} } }, 700); return; } } try { document.documentElement.style.overflow = 'hidden'; } catch (x) {} this.setState({ bkOpen: true, ddOpen: false, mOpen: false }); },
      closeBook: () => { try { document.documentElement.style.overflow = ''; } catch (x) {} this.setState({ bkOpen: false }); },
      resetBook: () => this.setState({ bkSent: false, bkErr: false }),
      sendBook: (e) => { if (e && e.preventDefault) e.preventDefault(); const f = e && e.target && e.target.elements ? e.target.elements : null; const ok = !!(f && f.name.value.trim() && /.+@.+\..+/.test(f.email.value.trim()) && /^(?:00971|971|0)?5[024568]\d{7}$/.test(String(f.mobile.value).replace(/\D/g, '')) && f.consent.checked); if (!ok) { this.setState({ bkErr: true }); return; } this.setState({ bkSent: true, bkErr: false }); },
      toggleM: () => { const o = !(this.state || {}).mOpen; this.setState({ mOpen: o, ddOpen: false }); },
      toggleMT: (e) => { if (e && e.preventDefault) e.preventDefault(); this.setState({ mT: !(this.state || {}).mT }); },
      toggleMImp: () => this.setState({ mSub: (this.state || {}).mSub === 'imp' ? null : 'imp' }),
      toggleMAes: () => this.setState({ mSub: (this.state || {}).mSub === 'aes' ? null : 'aes' }),
      toggleMMed: () => this.setState({ mSub: (this.state || {}).mSub === 'med' ? null : 'med' }),
      sendHB: (e) => { if (e && e.preventDefault) e.preventDefault(); const f = e && e.target && e.target.elements ? e.target.elements : null; const ok = !!(f && f.name.value.trim() && /.+@.+\..+/.test(f.email.value.trim()) && /^(?:00971|971|0)?5[024568]\d{7}$/.test(String(f.phone.value).replace(/\D/g, '')) && f.consent.checked); this.setState(ok ? { hbSent: true, hbErr: false } : { hbErr: true }); },
      resetHB: () => this.setState({ hbSent: false, hbErr: false }),
      sendCB: (e) => { if (e && e.preventDefault) e.preventDefault(); const f = e && e.target && e.target.elements ? e.target.elements : null; if (!f) return; const name = f.name.value.trim(), mobile = f.mobile.value.trim(), email = f.email.value.trim(); const err = { name: !name, email: !/.+@.+\..+/.test(email), mobile: !/^(?:00971|971|0)?5[024568]\d{7}$/.test(String(mobile).replace(/\D/g, '')), consent: !f.consent.checked }; if (err.name || err.email || err.mobile || err.consent) { this.setState({ cbErr: err }); return; } this.setState({ cbSent: true, cbErr: null, cbData: { name: name, mobile: mobile } }); },
      resetCB: () => this.setState({ cbSent: false, cbErr: null, cbData: null }),
      toggleTreat: (e) => { if (e && e.preventDefault) e.preventDefault(); const open = !(this.state || {}).ddOpen; this.setState({ ddOpen: open, navActive: open ? 'treat' : null }); },
      closeTreat: () => this.setState({ ddOpen: false, mOpen: false, navActive: null }),
      pickTreat: () => this.setState({ ddOpen: false, mOpen: false, navActive: 'treat' }),
      navHome: () => this.setState({ ddOpen: false, mOpen: false, navActive: 'home' }),
      navDocs: () => this.setState({ ddOpen: false, mOpen: false, navActive: 'docs' }),
      navAbout: () => this.setState({ ddOpen: false, mOpen: false, navActive: 'about' }),
      navContact: () => this.setState({ ddOpen: false, mOpen: false, navActive: 'contact' }),
      toggleLang: () => { this.setState({ lang: lang === 'en' ? 'ar' : 'en' }); setTimeout(() => { this._moveTabInd(); if (this._revealWhy) this._revealWhy(); }, 80); },
      setEn: () => this.setState({ lang: 'en' }),
      setAr: () => this.setState({ lang: 'ar' }),
      isEn: lang === 'en' ? 'true' : 'false',
      isAr: lang === 'ar' ? 'true' : 'false',
      enCls: lang === 'en' ? 'is-current' : '',
      arCls: lang === 'ar' ? 'is-current' : '',
      navItems: navItems,
      techItems: (t.tech.items || []).map((x) => ({ t: x.t, d: x.d, is_scan: x.ico === 'scan', is_tooth: x.ico === 'tooth', is_guide: x.ico === 'guide', is_smile: x.ico === 'smile', is_skin: x.ico === 'skin', is_glow: x.ico === 'glow' })),
      ...(() => {
        const TR = {"imp": [{"img": "/assets/images/treatment-implantology.webp", "pos": "40% 45%", "en": ["Single-tooth implants", "A titanium implant and natural-looking crown that replace one missing tooth."], "ar": ["زراعة سن واحد", "زرعة من التيتانيوم وتاج طبيعي المظهر لتعويض سن مفقود."]}, {"img": "/assets/images/treatment-surgery.webp", "pos": "center 25%", "en": ["Full-arch rehabilitation", "Fixed teeth on four to six implants, restoring a complete, confident smile."], "ar": ["إعادة تأهيل الفك الكامل", "أسنان ثابتة على أربع إلى ست زرعات لاستعادة ابتسامة كاملة وواثقة."]}, {"img": "/assets/images/clinic-implant-room-3d.webp", "pos": "center", "en": ["3D-guided surgery", "Digital planning and surgical guides for accurate, minimally invasive placement."], "ar": ["جراحة موجّهة ثلاثية الأبعاد", "تخطيط رقمي وأدلة جراحية لزراعة دقيقة وأقل تدخلًا."]}, {"img": "/assets/images/clinic-lounge-arch-3d.webp", "pos": "center", "en": ["Bone grafting & sinus lift", "Rebuilding bone where needed, so implants have a strong, lasting foundation."], "ar": ["ترقيع العظم ورفع الجيب", "إعادة بناء العظم عند الحاجة لتكون للزرعات قاعدة قوية ودائمة."]}], "aes": [{"img": "/assets/images/clinic-dental-window-3d.webp", "pos": "center", "en": ["Smile design", "Digital smile design that shapes the length, line and colour of your teeth to suit your face."], "ar": ["تصميم الابتسامة", "تصميم رقمي يحدد طول الأسنان وخطها ولونها بما يناسب وجهك."]}, {"img": "/assets/images/clinic-dental-room-3d.webp", "pos": "center", "en": ["Porcelain veneers", "Thin, hand-finished porcelain that corrects shape, gaps and colour with a natural glow."], "ar": ["قشور البورسلين", "طبقات رقيقة من البورسلين تصحح الشكل والفراغات واللون بلمعة طبيعية."]}, {"img": "/assets/images/treatment-aesthetic.webp", "pos": "45% 30%", "en": ["Teeth whitening", "Professional in-clinic and take-home whitening for a brighter shade that stays even."], "ar": ["تبييض الأسنان", "تبييض احترافي في العيادة وفي المنزل لدرجة أفتح ومتجانسة."]}, {"img": "/assets/images/treatment-invisible-braces.webp", "pos": "50% 40%", "en": ["Invisible braces", "Clear aligners that straighten teeth discreetly, for adults and teens."], "ar": ["التقويم الشفاف", "مصففات شفافة تقوّم الأسنان بشكل غير ملحوظ للبالغين والمراهقين."]}], "med": [{"img": "/assets/images/treatment-medical-aesthetics.webp", "pos": "60% 40%", "en": ["Dermal fillers & lips", "Hyaluronic fillers that restore volume and define the lips, cheeks and jawline, softly."], "ar": ["الفيلر والشفاه", "فيلر بحمض الهيالورونيك يعيد الامتلاء ويحدد الشفاه والخدين وخط الفك بنعومة."]}, {"img": "/assets/images/clinic-aesthetics-room-3d.webp", "pos": "center", "en": ["Anti-wrinkle injections", "Precise treatment that smooths frown and expression lines while keeping movement natural."], "ar": ["حقن التجاعيد", "علاج دقيق ينعّم خطوط العبوس والتعبير مع الحفاظ على حركة طبيعية."]}, {"img": "/assets/images/treatment-skin-rejuvenation.webp", "pos": "55% 40%", "en": ["Skin boosters & PDRN", "Micro-injections of hydration and regenerative actives for firmer, glowing skin."], "ar": ["معززات البشرة و PDRN", "حقن دقيقة للترطيب ومواد تجديدية لبشرة أكثر تماسكًا وإشراقًا."]}, {"img": "/assets/images/treatment-cosmetic.webp", "pos": "45% 40%", "en": ["HydraFacial & glow", "Deep cleansing, exfoliation and hydration in one gentle, no-downtime treatment."], "ar": ["هيدرافيشل والنضارة", "تنظيف عميق وتقشير وترطيب في علاج لطيف واحد دون فترة نقاهة."]}]};
        const ar = lang === 'ar';
        const tabs = [
          ['imp', ar ? 'زراعة الأسنان المتقدمة' : 'Advanced Implantology', '/advanced-implantology', ar ? 'جميع علاجات زراعة الأسنان' : 'View all implantology treatments'],
          ['aes', ar ? 'طب الأسنان التجميلي' : 'Aesthetic Dentistry', '/aesthetic-dentistry', ar ? 'جميع علاجات طب الأسنان التجميلي' : 'View all aesthetic dentistry treatments'],
          ['med', ar ? 'الطب التجميلي' : 'Medical Aesthetics', '/medical-aesthetics', ar ? 'جميع علاجات الطب التجميلي' : 'View all medical aesthetics treatments']
        ];
        const cur = (st.trTab && TR[st.trTab]) ? st.trTab : 'imp';
        const tab = tabs.find((x) => x[0] === cur);
        return {
          trAria: ar ? 'العلاجات حسب القسم' : 'Treatments by department',
          trLearn: ar ? 'اعرف المزيد' : 'Learn more',
          trTabs: tabs.map((x, i) => ({ label: x[1], num: '0' + (i + 1), cls: x[0] === cur ? 'is-active' : '', sel: x[0] === cur ? 'true' : 'false', pick: () => { const keys = ['imp', 'aes', 'med']; const st0 = this.state || {}; this.setState({ trTab: x[0], trIdx: 0, tsIdx: 0, trDir: keys.indexOf(x[0]) >= keys.indexOf(st0.trTab || 'imp') ? 'next' : 'prev', trAnim: ((st0.trAnim | 0) + 1) % 2 }); setTimeout(() => this._moveTabInd(), 20); setTimeout(() => this._moveTabInd(), 120); } })),
          trCur: cur,
          ...(() => {
            const ti = Math.max(0, Math.min(3, st.trIdx || 0));
            return {
              ttsImgs: TR[cur].map((it, i) => ({ src: it.img, pos: it.pos, cls: i === ti ? 'is-on' : '' })),
              ttsSteps: TR[cur].map((it, i) => ({ num: '0' + (i + 1), name: it[lang][0], desc: it[lang][1], href: tab[2] + '#included', cls: i === ti ? 'is-active' : '' })),
              ttsNum: '0' + (ti + 1),
              ttsBar: 'width:' + ((ti + 1) * 25) + '%'
            };
          })(),
          trItems: TR[cur].map((it, i) => {
            const o = { name: it[lang][0], desc: it[lang][1], href: tab[2] + '#included', cls: 'tt-i' + i };
            ['imp', 'aes', 'med'].forEach((k, n) => { const src = TR[k][i]; o['s' + n] = src.img; o['p' + n] = src.pos; o['c' + n] = k === cur ? 'is-on' : ''; o['a' + n] = k === cur ? src[lang][0] : ''; });
            return o;
          }),
          trAllHref: tab[2],
          ...(() => {
            const IMG = {
              imp: [{ img: '/assets/images/tr-implantology.webp', pos: '55% 50%' }],
              aes: [{ img: '/assets/images/tr-aesthetic.webp', pos: '68% 55%' }],
              med: [{ img: '/assets/images/tr-medical.webp', pos: '38% 60%' }]
            };
            const C = {
              imp: ar ? { t: 'زراعة الأسنان المتقدمة', l: 'زراعة أسنان لتعويض سن واحد أو أكثر من الأسنان المفقودة. يقيّم طبيب الأسنان مدى ملاءمتها لك، بما في ذلك صحة العظم واللثة، خلال الاستشارة.', b: ["زراعة سن واحد", "زراعة الأسنان بتقنية All-on-4", "زراعة الأسنان في نفس اليوم", "جراحة الزراعة الموجّهة", "ترقيع العظم"], c: 'تعرّف على زراعة الأسنان' }
                       : { t: 'Advanced Implantology', l: 'Dental implants to replace one or more missing teeth. Your dentist assesses suitability, including bone and gum health, at consultation.', b: ["Single Tooth Implant", "All-on-4 Dental Implants", "Same-Day Dental Implants", "Guided Implant Surgery", "Bone Grafting"], c: 'Learn about implants' },
              aes: ar ? { t: 'طب الأسنان التجميلي', l: 'علاجات تحسّن لون أسنانك وشكلها وانتظامها. يشرح لك طبيب الأسنان الخيارات والفوائد والمخاطر خلال الاستشارة.', b: ["قشور البورسلين", "قشور الكومبوزيت", "تبييض الأسنان", "التقويم الشفاف", "تجميل الابتسامة"], c: 'تعرّف على طب الأسنان التجميلي' }
                       : { t: 'Aesthetic Dentistry', l: 'Treatments that improve the colour, shape and alignment of your teeth. Your dentist explains the options, the benefits and the risks at consultation.', b: ["Porcelain Veneers", "Composite Veneers", "Teeth Whitening", "Clear Aligners", "Smile Makeover"], c: 'Learn about aesthetic dentistry' },
              med: ar ? { t: 'الطب التجميلي', l: 'علاجات يقودها الطبيب للوجه والبشرة. يقيّم طبيبك بشرتك وأهدافك، ويشرح ما يمكن لكل خيار تحقيقه وما لا يمكنه، خلال الاستشارة.', b: ["البوتوكس", "الفيلر", "معززات البشرة", "هيدرافيشل", "التقشير الكيميائي"], c: 'تعرّف على الطب التجميلي' }
                       : { t: 'Medical Aesthetics', l: 'Doctor-led treatments for the face and skin. Your doctor assesses your skin and goals, and explains what each option can and cannot do, at consultation.', b: ["Botox", "Dermal Fillers", "Skin Boosters", "HydraFacial", "Chemical Peels"], c: 'Learn about medical aesthetics' }
            };
            const HREF = {
              imp: ['/dental-implants', '/full-mouth-dental-implants', '/same-day-dental-implants', '/advanced-implantology' + '#included', '/advanced-implantology' + '#included'],
              aes: ['/porcelain-veneers', '/aesthetic-dentistry' + '#included', '/teeth-whitening', '/clear-aligners', '/aesthetic-dentistry' + '#included'],
              med: ['/botox', '/dermal-fillers', '/skin-boosters', '/medical-aesthetics' + '#included', '/medical-aesthetics' + '#included']
            };
            const idx = Math.max(0, Math.min(4, (st.tsIdx | 0)));
            const c = C[cur], n = ['imp', 'aes', 'med'].indexOf(cur) + 1;
            return {
              tsCls: 'is-' + cur + ' trs--' + (st.trDir || 'next') + ' trs--a' + ((st.trAnim | 0)),
              tsImgs: IMG[cur].map((im, i) => ({ src: im.img, pos: im.pos, alt: c.t, cls: 'is-on' })),
              tsNum: '0' + (idx + 1),
              tsBar: 'width:' + ((idx + 1) * 20) + '%',
              tsKicker: '0' + n + ' · ' + (ar ? 'القسم' : 'Department'),
              tsTitle: c.t, tsLede: c.l, tsCta: c.c, tsHref: tab[2],
              tsList: c.b.map((t, i) => ({ t: t, h: HREF[cur][i], n: '0' + (i + 1), cls: i === idx ? 'is-on' : '', pick: () => this.setState({ tsIdx: i, tsManual: Date.now() }) })),
              tmGroups: ['imp', 'aes', 'med'].map((k) => ({ t: C[k].t, l: C[k].l, img: IMG[k][0].img, pos: IMG[k][0].pos, alt: C[k].t, list: C[k].b.map((x, i) => ({ t: x, h: HREF[k][i] })), cta: C[k].c, href: tabs.find((x) => x[0] === k)[2] }))
            };
          })(),
          trAllLabel: tab[3]
        };
      })(),
      whyItems: (t.why.items || []).map((x) => ({ t: x.t, d: x.d, is_shield: x.ico === 'shield', is_info: x.ico === 'info', is_doc: x.ico === 'doc', is_link: x.ico === 'link' })),
      cbForm: !st.cbSent, cbSent: !!st.cbSent,
      cbE: { email: !!(st.cbErr && st.cbErr.email), emailInv: (st.cbErr && st.cbErr.email) ? 'true' : 'false', name: !!(st.cbErr && st.cbErr.name), mobile: !!(st.cbErr && st.cbErr.mobile), consent: !!(st.cbErr && st.cbErr.consent), nameInv: (st.cbErr && st.cbErr.name) ? 'true' : 'false', mobileInv: (st.cbErr && st.cbErr.mobile) ? 'true' : 'false' },
      cbThanks: st.cbData ? t.contact.thanks.replace('{name}', st.cbData.name) : '',
      cbWill: st.cbData ? t.contact.willCall.replace('{mobile}', st.cbData.mobile) : '',
      hbForm: !st.hbSent, hbSent: !!st.hbSent, hbErr: !!st.hbErr,
      hd: hd,
      manifesto: (() => {
        const txt = lang === 'ar'
          ? 'في عيادة فيريتاس، نؤمن بأن الرعاية الصحية الاستثنائية تبدأ بـ |الثقة والرحمة والابتكار.| نحن ملتزمون بتقديم رعاية شاملة للأسنان والتجميل من خلال التكنولوجيا المتقدمة والخبرة السريرية ونهج شخصي.'
          : 'At Veritas Clinic, we believe that exceptional healthcare begins with |trust, compassion, and innovation.| We are dedicated to providing comprehensive dental and aesthetic care through advanced technology, clinical expertise, and a personalised approach.';
        const words = [];
        txt.split('|').forEach((part, k) => part.trim().split(/\s+/).forEach((w) => words.push({ t: w, gold: k === 1 })));
        const on = Math.round((st.revealP || 0) * words.length);
        return {
          aria: lang === 'ar' ? 'من نحن' : 'Our promise',
          full: txt.split('|').join(''),
          words: words.map((w, i) => ({ t: w.t, cls: (i < on ? 'is-on' : '') + (w.gold ? ' is-gold' : '') }))
        };
      })(),
      ruleCls: st.ruleDrawn ? 'is-drawn' : '',
      ruleRef: this._rRef || (this._rRef = (el) => {
        if (!el || this._ruleIO) return;
        if (typeof IntersectionObserver === 'undefined') { this.setState({ ruleDrawn: true }); return; }
        this._ruleIO = new IntersectionObserver((es) => {
          if (es.some((e) => e.isIntersecting)) { this.setState({ ruleDrawn: true }); this._ruleIO.disconnect(); }
        }, { threshold: 0.25 });
        this._ruleIO.observe(el);
      }),
      manifestoRef: this._mRef || (this._mRef = (el) => {
        this._manifestoEl = el;
        if (!el) return;
        this._updateReveal();
        if (!this._io && typeof IntersectionObserver !== 'undefined') {
          const steps = []; for (let k = 0; k <= 40; k++) steps.push(k / 40);
          this._io = new IntersectionObserver((entries) => {
            if ((window.innerHeight || 0) <= 1600) return;
            const ratio = entries[entries.length - 1].intersectionRatio;
            const p = Math.min(1, ratio / 0.9);
            if (p !== (this.state && this.state.revealP)) this.setState({ revealP: p });
          }, { threshold: steps });
          this._io.observe((el.closest && el.closest('.about__grid')) || el);
        }
      }),
      videoRef: this._videoRef,
      splashOn: (st.intro || 'wait') !== 'done',
      splashCls: st.intro === 'ready' ? 'is-ready' : st.intro === 'leaving' ? 'is-ready is-leaving' : '',
      introLogoCls: ['wait', 'ready'].indexOf(st.intro || 'wait') >= 0 ? 'is-intro' : '',
      splashLogoRef: this._splashRef || (this._splashRef = (el) => { this._splashEl = el; }),
      headerLogoRef: this._hlRef || (this._hlRef = (el) => { this._headerLogoEl = el; }),
      doctorAlt: this._fmt(t.about.doctorAlt, { name: t.clinic.doctorName }),
      gallery: gallery,
      fanCls: revealed ? '' : 'is-hidden',
      fanHover: () => show((front + 1) % 3),
      treatments: treatments,
      bookingSteps: bookingSteps,
      faqs: faqs,
      sideAlt: lang === 'ar' ? { faq: 'امرأة مبتسمة ببشرة مشرقة أمام جدار أخضر هادئ', contact: 'جدار شعار فيريتاس الأخضر بجانب مكتب الاستقبال' } : { faq: 'Smiling woman with glowing skin against a soft green wall', contact: 'The green Veritas logo wall beside the front desk' },
      mapOpen: lang === 'ar' ? 'افتح في خرائط جوجل' : 'Open in Google Maps',
      mapTitle: lang === 'ar' ? 'موقع عيادة فيريتاس على خرائط جوجل' : 'Veritas Polyclinic location on Google Maps',
      heroShort: lang === 'ar' ? 'اكتشف رعاية متقدمة في طب الأسنان والتجميل،\nمصممة بعناية من أجلك.' : 'Discover advanced dental and aesthetic care,\nthoughtfully designed around you.',
      heroFacts: t.hero.facts || t.hero.marquee.slice(0, 3),
      approachSteps: t.approach.steps.map((x, i) => ({
        title: x.title, body: x.body, num: '0' + (i + 1), cls: (st.stepsIn || [])[i] ? 'is-in' : '',
        // total turn in half-turns: scrolling to a card turns it once, every tap/click turns it once more (any number of times)
        rot: String((((st.stepsIn || [])[i] ? 1 : 0) + ((st.stepFlips || [])[i] || 0) + (st.stepHover === i ? 1 : 0)) * 180),
        flip: () => {
          if ((window.innerWidth || 1024) > 900) return;
          // with a mouse the hover already turns the card, so a click doesn't add a second (cancelling) turn;
          // a tap always turns it
          const tapped = Date.now() - (this._touchAt || 0) < 1200;
          if (!tapped) { try { if (window.matchMedia('(hover: hover)').matches) return; } catch (e) {} }
          const f = ((this.state && this.state.stepFlips) || []).slice();
          f[i] = (f[i] || 0) + 1;
          this.setState({ stepFlips: f });
        },
        // with a mouse: shows the other side while the pointer is on the card, turns back when it leaves
        hoverOn: () => {
          if ((window.innerWidth || 1024) > 900) return;
          if (Date.now() - (this._touchAt || 0) < 1200) return;
          try { if (!window.matchMedia('(hover: hover)').matches) return; } catch (e) { return; }
          if ((this.state && this.state.stepHover) !== i) this.setState({ stepHover: i });
        },
        hoverOff: () => {
          if ((this.state && this.state.stepHover) === i) this.setState({ stepHover: null });
        },
        tilt: this._tiltFn || (this._tiltFn = (e) => {
          const el = e.currentTarget; if (!el || !el.getBoundingClientRect) return;
          const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          const set = (k, v) => el.style.setProperty(k, v);
          set('--rx', ((0.5 - y) * 14).toFixed(2) + 'deg'); set('--ry', ((x - 0.5) * 18).toFixed(2) + 'deg');
          set('--mx', (x * 100).toFixed(1) + '%'); set('--my', (y * 100).toFixed(1) + '%');
          set('--px', ((0.5 - x) * 16).toFixed(1) + 'px'); set('--py', ((0.5 - y) * 16).toFixed(1) + 'px');
          set('--sx', ((0.5 - x) * 34).toFixed(1) + 'px'); set('--sy', (22 + (0.5 - y) * 22).toFixed(1) + 'px');
          el.classList.add('is-tilt');
        }),
        untilt: this._untiltFn || (this._untiltFn = (e) => {
          const el = e.currentTarget; if (!el) return;
          ['--rx', '--ry', '--mx', '--my', '--px', '--py', '--sx', '--sy'].forEach((k) => el.style.removeProperty(k));
          el.classList.remove('is-tilt');
        }),
        img: ['/assets/images/clinic-consult-3d.webp', '/assets/images/clinic-dental-window-3d.webp', '/assets/images/clinic-aesthetics-room-3d.webp', '/assets/images/clinic-dental-room-3d.webp'][i],
        pos: ['50% 50%', '55% 50%', '50% 50%', '70% 30%'][i],
        alt: (lang === 'ar'
          ? ['غرفة استشارة هادئة في عيادة فيريتاس', 'غرفة علاج أسنان بمكتب وشاشة للتخطيط الرقمي', 'غرفة علاج تجميلي بإضاءة دافئة', 'امرأة مبتسمة ببشرة مشرقة بعد العلاج']
          : ['A calm consultation room at Veritas', 'Dental room with a desk and screen for digital planning', 'Aesthetic treatment room with warm lighting', 'Smiling woman with glowing skin after treatment'])[i]
      })),
      amCta: lang === 'ar' ? 'احجز استشارة' : 'Book a consultation',
      amSteps: t.approach.steps.map((x, i) => {
        const ar = lang === 'ar', on = ((st.amIdx || 0) === i);
        return {
          n: '0' + (i + 1),
          k: '0' + (i + 1) + ' · ' + x.title,
          h: (ar ? ['أهدافك أولاً.', 'خطة تراها قبل أن نبدأ.', 'رعاية دقيقة وبالوتيرة التي تناسبك.', 'نتائج تدوم.'] : ['Your goals come first.', 'A plan you can see before it begins.', 'Precise care, at your pace.', 'Results that are made to last.'])[i],
          p: x.body,
          tags: (ar ? ['استشارة · تقييم الابتسامة والبشرة · أشعة', 'تصميم الابتسامة الرقمي · مسح ثلاثي الأبعاد · تكاليف واضحة', 'زراعة الأسنان · تجميل الأسنان · الطب التجميلي', 'زيارات مراجعة · خطة رعاية · إرشادات منزلية'] : ['Consultation · Smile & skin assessment · X-rays', 'Digital smile design · 3D scans · Clear costs', 'Implants · Aesthetic dentistry · Medical aesthetics', 'Review visits · Care plan · Home guidance'])[i],
          on: on ? 'is-on' : '', hidden: on ? 'false' : 'true',
          img: ['/assets/images/clinic-consult-3d.webp', '/assets/images/clinic-dental-window-3d.webp', '/assets/images/clinic-aesthetics-room-3d.webp', '/assets/images/clinic-dental-room-3d.webp'][i],
          pos: ['50% 50%', '55% 50%', '50% 50%', '70% 30%'][i],
          alt: (ar ? ['غرفة استشارة هادئة في عيادة فيريتاس', 'غرفة علاج أسنان بمكتب وشاشة للتخطيط الرقمي', 'غرفة علاج تجميلي بإضاءة دافئة', 'امرأة مبتسمة ببشرة مشرقة بعد العلاج'] : ['A calm consultation room at Veritas', 'Dental room with a desk and screen for digital planning', 'Aesthetic treatment room with warm lighting', 'Smiling woman with glowing skin after treatment'])[i]
        };
      }),
      amRef: this._amRefFn || (this._amRefFn = (el) => {
        this._amEl = el;
        if (!el) return;
        if ((window.innerHeight || 0) > 1600) el.classList.add('am--timed');
        this._updateAm();
        if (!this._amKey) { this._amKey = (ev) => {
          const k = ev.key; const down = k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !ev.shiftKey); const up = k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && ev.shiftKey);
          if (!down && !up) return; const t = ev.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
          const a = this._amEl; if (!a) return; const vw = window.innerWidth || 1024, vh = window.innerHeight || 800; if (vw <= 900 || vh > 1600) return;
          const r = a.getBoundingClientRect(), total = r.height - vh; if (total <= 0) return;
          const p = -r.top / total; if (p > 1.02) return; if (p < -0.005) { if (!down || p < -0.15) return; ev.preventDefault(); window.scrollTo({ top: window.scrollY + r.top + 1, behavior: 'instant' }); return; }
          const cur = Math.max(0, Math.min(3, Math.round(p * 3))); const nxt = cur + (down ? 1 : -1);
          if (nxt < 0 || nxt > 3) return;
          ev.preventDefault(); const y = window.scrollY + r.top + total * nxt / 3 + 1;
          window.scrollTo({ top: y, behavior: 'instant' });
        }; window.addEventListener('keydown', this._amKey); }
      }),
      team: (() => {
        const ar = lang === 'ar';
        const idx = typeof st.teamIdx === 'number' ? st.teamIdx : 0;
        const list = [
          { src: '/assets/images/doctor-rawa-taher-portrait-v2.webp', pos: '50% 20%',
            en: ['Founder · Implantologist', 'Dr. Rawa Taher', 'Advanced dental implants, full-mouth rehabilitation and oral surgery.'],
            ar: ['المؤسس · أخصائي زراعة الأسنان', 'د. روا طاهر', 'زراعة الأسنان المتقدمة وإعادة تأهيل الفم بالكامل وجراحة الفم.'] },
          { src: '/assets/images/doctor-aesthetic-dentist-portrait-v2.webp', pos: '50% 25%',
            en: ['Aesthetic dentist', '[Doctor name]', 'Smile design, porcelain veneers, composite veneers and professional whitening.'],
            ar: ['طبيب أسنان تجميلي', '[اسم الطبيب]', 'تصميم الابتسامة وقشور البورسلين وقشور الكومبوزيت والتبييض.'] },
          { src: '/assets/images/doctor-aesthetic-physician-portrait-v2.webp', pos: '50% 18%',
            en: ['Aesthetic physician', '[Doctor name]', 'Medical aesthetics: injectables, fillers and skin boosters.'],
            ar: ['طبيب تجميل', '[اسم الطبيب]', 'الطب التجميلي: الحقن والفيلر ومعززات البشرة.'] },
          { src: '/assets/images/doctor-dermatologist-portrait-v2.webp', pos: '50% 22%',
            en: ['Dermatologist', '[Doctor name]', 'Skin boosters, microneedling and pigmentation treatment.'],
            ar: ['طبيب جلدية', '[اسم الطبيب]', 'معززات البشرة والوخز بالإبر الدقيقة وعلاج التصبغات.'] }
        ];
        return {
          eyebrow: ar ? 'أطباؤنا' : 'Our doctors',
          title: ar ? { before: 'تعرّف على', script: 'فريقنا' } : { before: 'Meet the', script: 'specialists' },
          cta: ar ? 'تعرّف على فريقنا' : 'Meet our team',
          photoSoon: ar ? 'الصورة قريبًا' : 'Photo coming soon',
          viewProfile: ar ? 'عرض الملف' : 'View profile',
          cards: list.map((x, i) => {
            const v = ar ? x.ar : x.en;
            return {
              src: x.src, pos: x.pos, hasPhoto: !!x.src, noPhoto: !x.src,
              title: v[0], name: v[1], spec: v[2], alt: x.cover ? v[1] : v[1] + ', ' + v[0],
              cls: (i === idx ? 'is-active' : '') + (x.cover ? ' is-cover' : ''),
              pick: () => { this._teamPicked = Date.now(); if (i !== idx) this.setState({ teamIdx: i }); },
              href: '/booking' + '#doc-' + [0, 1, 3, 4][i],
              linkLabel: (ar ? 'عرض ملف ' : 'View profile: ') + v[1] + ', ' + v[0],
              go: () => { try { window.sessionStorage.setItem('veritasDoc', String([0, 1, 3, 4][i])); } catch (e) {} }
            };
          })
        };
      })(),
      tgridRef: this._tgRef || (this._tgRef = (el) => {
        if (!el || this._tgIO) return;
        if (typeof IntersectionObserver === 'undefined' || (window.innerHeight || 0) > 1600) { this.setState({ tSeen: [true, true, true] }); return; }
        this._tgIO = new IntersectionObserver((es) => {
          const cur = ((this.state && this.state.tSeen) || []).slice();
          let changed = false;
          es.forEach((e) => {
            const k = Array.prototype.indexOf.call(el.querySelectorAll('.tcard'), e.target);
            if (k < 0) return;
            // plays every time a card comes into view; resets once it has fully left the screen
            const on = e.isIntersecting && e.intersectionRatio >= 0.3 ? true : (!e.isIntersecting ? false : cur[k]);
            if (!!cur[k] !== !!on) { cur[k] = on; changed = true; }
          });
          if (changed) this.setState({ tSeen: cur });
        }, { threshold: [0, 0.3] });
        Array.prototype.forEach.call(el.querySelectorAll('.tcard'), (li) => this._tgIO.observe(li));
      }),
      stepsCls: st.stepsFan ? 'is-fanned' : '',
      stepsRef: this._sRef || (this._sRef = (el) => {
        if (el) this._stepsEl = el;
        if (!el || this._stepsIO) return;
        if (typeof IntersectionObserver === 'undefined' || (window.innerHeight || 0) > 1600) { this.setState({ stepsIn: [true, true, true, true] }); return; }
        // each card flips once its top passes the upper part of the screen, and flips back once it has left (so it replays)
        this._stepsIO = new IntersectionObserver((es) => {
          const cur = ((this.state && this.state.stepsIn) || []).slice();
          let changed = false;
          es.forEach((e) => {
            const k = Array.prototype.indexOf.call(el.querySelectorAll('.step'), e.target);
            if (k < 0) return;
            const on = !!e.isIntersecting;
            if (!!cur[k] !== on) { cur[k] = on; changed = true; }
          });
          if (changed) this.setState({ stepsIn: cur });
        }, { threshold: 0, rootMargin: '0px 0px -42% 0px' });
        Array.prototype.forEach.call(el.querySelectorAll('.step'), (li) => this._stepsIO.observe(li));
      }),
      teamRef: this._tRef || (this._tRef = (el) => { this._teamEl = el; if (el) this._updateTeam(); }),
      teamPrev: () => this._teamStep(-1),
      teamNext: () => this._teamStep(1),
      teamRowRef: this._trRef || (this._trRef = (el) => {
        if (this._teamRow === el) return;
        if (this._teamRow && this._onTeamRow) this._teamRow.removeEventListener('scroll', this._onTeamRow);
        this._teamRow = el;
        if (!el) return;
        this._onTeamRow = () => {
          if ((window.innerWidth || 1024) > 1000) return;
          const kids = el.children; if (!kids.length) return;
          const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
          let best = 0, bd = Infinity;
          for (let k = 0; k < kids.length; k++) { const r = kids[k].getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = k; } }
          if (best !== (this.state && this.state.teamIdx)) this.setState({ teamIdx: best });
        };
        el.addEventListener('scroll', this._onTeamRow, { passive: true });
      }),
      clinic: (() => {
        const B = (h) => h;
        const ar = lang === 'ar';
        const list = [
          ['/assets/images/clinic-reception-3d.webp', 'is-big', 'Reception', 'الاستقبال', 'The Veritas reception, with a curved wood desk and green logo wall', 'استقبال فيريتاس بمكتب خشبي منحني وجدار أخضر يحمل الشعار'],
          ['/assets/images/clinic-lounge-3d.webp', '', 'Lounge', 'الصالة', 'Waiting lounge with soft green seating and olive trees', 'صالة انتظار بمقاعد خضراء ناعمة وأشجار زيتون'],
          ['/assets/images/clinic-lounge-arch-3d.webp', '', 'Waiting area', 'منطقة الانتظار', 'Waiting area with a curved sofa beside the arched glass doors', 'منطقة انتظار بأريكة منحنية بجانب أبواب زجاجية مقوّسة'],
          ['/assets/images/clinic-implant-room-3d.webp', '', 'Treatment suite', 'غرفة العلاج', 'Dental treatment suite with a modern chair and warm lighting', 'غرفة علاج أسنان بكرسي حديث وإضاءة دافئة'],
          ['/assets/images/clinic-corridor-3d.webp', '', 'Corridor', 'الممر', 'Warm-lit corridor with wood doors and the Veritas logo on the wall', 'ممر بإضاءة دافئة وأبواب خشبية وشعار فيريتاس على الجدار'],
          ['/assets/images/clinic-treatment-3d.webp', '', 'Dental suite', 'جناح الأسنان', 'Dental suite with a curved glass wall and treatment chair', 'جناح أسنان بجدار زجاجي منحني وكرسي علاج'],
          ['/assets/images/clinic-dental-room-3d.webp', '', 'Treatment room', 'غرفة العلاج', 'Treatment room with wooden shelving and a dental chair', 'غرفة علاج برفوف خشبية وكرسي أسنان']
        ];
        return {
          eyebrow: ar ? 'عيادتنا' : 'Our clinic',
          title: ar ? { before: 'مساحة صُممت', script: 'للهدوء' } : { before: 'A space designed for', script: 'calm' },
          lede: ar ? 'من لحظة دخولك، صُممت عيادة فيريتاس لتشعرك بالراحة: ضوء دافئ ومواد طبيعية وغرف علاج خاصة.' : 'From the moment you arrive, Veritas is designed to put you at ease: warm light, natural materials and private treatment suites.',
          prevLabel: ar ? 'الصورة السابقة' : 'Previous photo',
          nextLabel: ar ? 'الصورة التالية' : 'Next photo',
          prev: () => { this._cfHold = Date.now(); this.setState({ cfIdx: (((st.cfIdx || 0) - 1) % list.length + list.length) % list.length }); },
          next: () => { this._cfHold = Date.now(); this.setState({ cfIdx: ((st.cfIdx || 0) + 1) % list.length }); },
          pause: () => { if (Date.now() - (this._touchAt || 0) < 1200) return; try { if (window.innerWidth > 700 && window.matchMedia('(hover: hover)').matches) this._cfPaused = true; } catch (e) {} },
          resume: () => { this._cfPaused = false; },
          touchStart: (e) => { const t = e.touches && e.touches[0]; this._cfX = t ? t.clientX : null; },
          touchEnd: (e) => {
            const t = e.changedTouches && e.changedTouches[0];
            if (this._cfX == null || !t) return;
            const dx = t.clientX - this._cfX; this._cfX = null;
            if (Math.abs(dx) < 40) return;
            this._cfHold = Date.now();
            const n = list.length, cur = st.cfIdx || 0;
            const fwd = window.innerWidth <= 700 ? dx > 0 : dx < 0;
            this.setState({ cfIdx: fwd ? (cur + 1) % n : ((cur - 1) % n + n) % n });
          },
          photos: list.map((x, i) => {
            const n = list.length, cur = st.cfIdx || 0;
            let d = ((i - cur) % n + n) % n; if (d > n / 2) d -= n;
            const cf = d === 0 ? 'is-c' : d === 1 ? 'is-r' : d === -1 ? 'is-l' : d === 2 ? 'is-b' : d === -2 ? 'is-bl' : 'is-h';
            return {
              src: B(x[0]), cls: x[1], cap: ar ? x[3] : x[2], alt: ar ? x[5] : x[4], cf: cf,
              hidden: d === 0 ? 'false' : 'true', dot: d === 0 ? 'is-on' : '',
              go: () => { if (d !== 0) { this._cfHold = Date.now(); this.setState({ cfIdx: i }); } }
            };
          })
        };
      })(),
      err: err,
      submitted: !!st.submitted,
      notSubmitted: !st.submitted,
      thanksText: this._fmt(t.contact.thanks, { name: firstName }),
      willCallText: this._fmt(t.contact.willCall, { mobile: st.submittedMobile || form.mobile, time: t.contact.times[timeKey].phrase }),
      onName: (e) => { form.name = e.target.value; if (err.name) setErr('name', false); },
      onMobile: (e) => { form.mobile = e.target.value; if (err.mobile) setErr('mobile', false); },
      blurName: () => setErr('name', validators.name()),
      blurMobile: () => setErr('mobile', validators.mobile()),
      onTime: (e) => { form.time = e.target.value; },
      onConsent: (e) => { form.consent = e.target.checked; if (err.consent) setErr('consent', false); },
      submit: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const next = { name: validators.name(), mobile: validators.mobile(), consent: validators.consent() };
        if (next.name || next.mobile || next.consent) {
          this.setState({ err: next });
          const first = ['name', 'mobile', 'consent'].find((k) => next[k]);
          const el = document.getElementById('cb-' + first);
          if (el) el.focus();
          return;
        }
        this.setState({ submitted: true, submittedMobile: form.mobile, submittedTime: form.time, err: { name: false, mobile: false, consent: false } });
      },
      resetForm: () => {
        this._form = { name: '', mobile: '', time: 'morning', consent: false };
        this.setState({ submitted: false, submittedMobile: '', submittedTime: null });
      }
    };
  }
}
