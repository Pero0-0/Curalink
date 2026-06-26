/* 
 * Cure Link - Premium Multi-Page Interactive Engine 
 * Integrated Three.js 3D Rendering, GSAP Scroll Animations, Leaflet Cyber Map,
 * Bilingual AR/ENG Translator, Dark/Light Theme Engine, and Biometric Sign Up Portal.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. PAGE SETUP & TRANSITIONS
    // ==========================================
    document.body.classList.add('fade-in');

    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 800);
            }, 1000);
        });
    }

    // Sticky Header Navigation
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('sticky');
            } else {
                navbar.classList.remove('sticky');
            }
        });
    }

    // Mobile Navigation Drawer Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                navLinks.style.display = 'none';
            } else {
                navLinks.classList.add('active');
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = navbar.offsetHeight + 'px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'var(--bg-darker)';
                navLinks.style.padding = '2rem';
                navLinks.style.borderBottom = '1px solid var(--glass-border)';
            }
        });
    }

    // ==========================================
    // 2. TEXT TYPING EFFECT (Hero Section)
    // ==========================================
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const phrasesEn = ["Emergency Platform.", "Saves Lives.", "Reduces Delay.", "Integrates Care."];
        const phrasesAr = ["منصة طوارئ ذكية.", "تنقذ الأرواح.", "تقلل التأخير.", "تدمج الرعاية الصحية."];
        let wordIdx = 0;
        let charIdx = 0;
        let isDeleting = false;
        let speed = 100;

        function type() {
            const lang = localStorage.getItem('lang') || 'en';
            const phrases = lang === 'ar' ? phrasesAr : phrasesEn;
            const current = phrases[wordIdx] || phrasesEn[0];

            if (isDeleting) {
                typingText.textContent = current.substring(0, charIdx - 1);
                charIdx--;
                speed = 50;
            } else {
                typingText.textContent = current.substring(0, charIdx + 1);
                charIdx++;
                speed = 100;
            }

            if (!isDeleting && charIdx === current.length) {
                isDeleting = true;
                speed = 2000; // Pause at end
            } else if (isDeleting && charIdx === 0) {
                isDeleting = false;
                wordIdx = (wordIdx + 1) % phrases.length;
                speed = 500; // Delay before next
            }
            setTimeout(type, speed);
        }
        type();
    }

    // ==========================================
    // 3. WIDGETS INJECTION (Theme, Lang, Sign Up)
    // ==========================================
    function injectWidgets() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            if (document.getElementById('theme-toggle')) return;

            // Theme Toggle Button
            const themeLi = document.createElement('li');
            themeLi.innerHTML = `<button id="theme-toggle" class="nav-icon-btn" title="Toggle Theme"><i class="fas fa-moon"></i></button>`;
            navLinks.appendChild(themeLi);

            // Language Switcher Button
            const langLi = document.createElement('li');
            langLi.innerHTML = `<button id="lang-toggle" class="nav-icon-btn" style="font-weight: 700; font-size: 0.8rem; font-family: 'Outfit', sans-serif;" title="Switch Language">AR</button>`;
            navLinks.appendChild(langLi);

            // Sign Up / Log In Button - Redirect to Auth Page
            const signupLi = document.createElement('li');
            signupLi.innerHTML = `<a href="index.html" id="signup-nav-btn" class="btn btn-primary" style="padding: 10px 22px; border-radius: 50px; display: inline-block; white-space: nowrap;">Sign Up / Log In</a>`;
            navLinks.appendChild(signupLi);
        }

        // Inject Signup Modal HTML to body
        if (!document.getElementById('signup-modal-wrapper')) {
            const modalWrapper = document.createElement('div');
            modalWrapper.id = 'signup-modal-wrapper';
            modalWrapper.innerHTML = `
            <div id="signup-modal" class="modal-backdrop">
                <div class="modal-content glass glow-border">
                    <button id="modal-close" class="modal-close-btn">&times;</button>
                    <div class="modal-header">
                        <h2>Join Cure Link</h2>
                        <p>Create your clinical profile for instant emergency sync.</p>
                    </div>
                    <form id="signup-form" class="modal-form">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" class="glass" required placeholder="Dr. Alex Reed">
                        </div>
                        <div class="form-group">
                            <label>Email Address</label>
                            <input type="email" class="glass" required placeholder="alex@curelink.med">
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label>Blood Type</label>
                                <select class="glass" required>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Biometric Auth</label>
                                <button type="button" id="biometrics-btn" class="btn btn-outline" style="padding: 12px; width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;">
                                    <i class="fas fa-fingerprint"></i> <span>Sync Biometrics</span>
                                </button>
                            </div>
                        </div>
                        <div id="biometrics-scanner-box" class="biometrics-box" style="display: none; margin-top: 15px;">
                            <div class="scanner-grid">
                                <div class="scanner-laser"></div>
                                <i class="fas fa-fingerprint scanner-icon"></i>
                            </div>
                            <p class="scanner-text">Scanning fingerprint...</p>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;">Create Secure Profile</button>
                    </form>
                </div>
            </div>
            `;
            document.body.appendChild(modalWrapper);
        }
    }

    injectWidgets();

    // ==========================================
    // 4. TRANSLATION ENGINE & DICTIONARY
    // ==========================================
    function translateTextContent(lang) {
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;

        const textMap = {
            // Dashboard specific translations
            "Real-time ECG Stream": "بث تخطيط القلب في الوقت الفعلي",
            "CHANNEL 01 • PRECORDIAL LEAD V3": "القناة 01 • اتصال الصدر V3",
            "CPR Rhythm Guide": "دليل إيقاع الإنعاش القلبي الرئوي",
            "Push Hard and Fast": "اضغط بقوة وبسرعة",
            "COMPRESSION DEPTH: OPTIMAL": "عمق الضغط: مثالي",
            "START METRONOME": "بدء الميترونوم",
            "STOP METRONOME": "إيقاف الميترونوم",
            "Active Patients": "المرضى النشطين",
            "VIEW ALL": "عرض الكل",
            "ADD PATIENT": "إضافة مريض",
            "Emergency Protocol": "بروتوكول الطوارئ",
            "Next of Kin": "أقرب الأقرباء",
            "Blood Type": "فصيلة الدم",
            "Allergies": "الحساسية",
            "CANCEL ALERT": "إلغاء التنبيه",
            "CONFIRM SOS": "تأكيد الاستغاثة",
            "CANCEL": "إلغاء",
            "CONFIRM": "تأكيد",
            "Patient Logs": "سجلات المريض",
            "FULL HISTORY": "السجل الكامل",
            "Ambulance Unit": "وحدة الإسعاف",
            "Split-View Emergency Console": "لوحة تحكم الطوارئ متعددة الشاشات",
            "Overview": "نظرة عامة",
            "Real-time Vitals": "المؤشرات الحيوية في الوقت الفعلي",
            "SOS Command": "أمر الاستغاثة",
            "SYSTEM STATUS": "حالة النظام",
            "Encrypted Link Active": "الرابط المشفر نشط",
            "GPS: CONNECTED": "الموقع الجغرافي: متصل",
            "Server: ONLINE": "الخادم: متصل",
            "Connection Strong": "الاتصال قوي",
            "Battery": "البطارية",
            "Time": "الوقت",
            "Dubai, UAE": "دبي، الإمارات العربية المتحدة",
            "Search vitals, patients, protocols...": "ابحث عن المؤشرات الحيوية، المرضى، البروتوكولات...",
            "Dubai": "دبي",
            "STREET ADDRESS": "عنوان الشارع",
            "Sheikh Zayed Road, Zone 4": "شارع الشيخ زايد، المنطقة 4",
            "LIVE SOS SIGNAL": "إشارة الاستغاثة المباشرة",

            // Navigation
            "Home": "الرئيسية",
            "Clinical Modules": "الأقسام السريرية",
            "SOS System": "نظام الطوارئ",
            "Blood Bank": "بنك الدم",
            "Monitoring": "المراقبة الذكية",
            "CPR Device": "جهاز الإنعاش",
            "Health Monitoring": "المراقبة الصحية",
            "About": "من نحن",
            "Contact": "اتصل بنا",
            "Sign Up": "تسجيل جديد",
            "Sign Up / Log In": "تسجيل الدخول / تسجيل جديد",
            "Search Clinic": "بحث العيادات",
            "Portal Profile Switcher": "مبدل ملف تعريف البوابة",
            "Emergency Core": "طوارئ القلب",
            "Donor Hub": "مركز المتبرعين",
            "Registry Center": "مركز السجل",

            // Hero Landing
            "AI-POWERED HEALTHCARE": "الرعاية الصحية بالذكاء الاصطناعي",
            "Cure Link": "كيور لينك",
            "Smart Healthcare": "الرعاية الصحية الذكية",
            "Emergency SOS": "طوارئ SOS",
            "Explore Features": "استكشف الميزات",
            "Our Ecosystem": "نظامنا البيئي",
            "Integrated Solutions": "حلول متكاملة",
            "Everything you need for immediate medical intervention in one unified platform.": "كل ما تحتاجه للتدخل الطبي الفوري في منصة واحدة موحدة.",

            // SOS Page
            "EMERGENCY SYSTEM": "نظام الطوارئ",
            "Instant SOS Protocol": "بروتوكول SOS الفوري",
            "Our system automatically detects your GPS location and transmits your vital data to the nearest available emergency response team in milliseconds.": "يقوم نظامنا تلقائيًا بتحديد موقعك الجغرافي ونقل بياناتك الحيوية إلى أقرب فريق استجابة للطوارئ في أجزاء من الثانية.",
            "System Online & Ready": "النظام متصل وجاهز",
            "Press and hold for 2 seconds to activate": "اضغط مع الاستمرار لمدة ثانيتين للتنشيط",

            // Blood Bank
            "INVENTORY INTELLIGENCE": "ذكاء المخزون",
            "Smart Blood Bank Network": "شبكة بنك الدم الذكية",
            "Direct communication between donors and hospitals. Real-time tracking of blood types, quantities, and critical shortages across the entire network.": "اتصال مباشر بين المتبرعين والمستشفيات. تتبع في الوقت الفعلي لفصائل الدم وكمياتها والنقص الحرج عبر الشبكة بأكملها.",
            "Search Blood Supply": "البحث عن فصيلة",
            "Search blood groups (A+, O-, etc.)": "ابحث عن فصائل الدم (A+, O-, إلخ)",
            "Become a Donor": "كن متبرعاً",
            "Active Hospital Stock": "مخزون المستشفيات النشط",

            // Monitoring
            "WEARABLE INTEGRATION": "تكامل الأجهزة القابلة للارتداء",
            "Proactive Health Tracking": "تتبع الصحة الاستباقي",
            "Continuous real-time tracking of Heart rate, Oxygen levels, and Blood pressure. Early detection of anomalies before they become emergencies.": "تتبع مستمر في الوقت الفعلي لمعدل ضربات القلب ومستويات الأكسجين وضغط الدم. الكشف المبكر عن الاختلالات قبل أن تصبح حالات طارئة.",
            "Link Wearable": "ربط الساعة",
            "View Dashboard": "عرض لوحة التحكم",
            "Live Health Telemetry": "قياسات الصحة الحية",

            // CPR Device
            "STANDALONE INTELLIGENCE": "الذكاء المستقل",
            "Smart CPR Standalone Device": "جهاز الإنعاش القلبي الرئوي الذكي المستقل",
            "A life-saving standalone device that works independently without internet. Providing immediate intervention and guidance when every second counts.": "جهاز مستقل لإنقاذ الحياة يعمل بشكل مستقل بدون إنترنت. تقديم التدخل والتوجيه الفوري عندما تكون كل ثانية ذات أهمية.",
            "Pre-Order Device": "اطلب الجهاز مسبقاً",
            "Technical Specs": "المواصفات الفنية",
            "Real-time Chest Compressions Guide": "دليل ضغطات الصدر في الوقت الفعلي",

            // About
            "OUR MISSION": "مهمتنا",
            "The Future of Medical Speed": "مستقبل السرعة الطبية",
            "Cure Link is an integrated smart digital healthcare platform aimed at improving emergency response speed and medical services efficiency by merging multiple advanced systems in one unified environment.": "Cure Link هي منصة رقمية ذكية متكاملة في مجال الرعاية الصحية، تهدف إلى تحسين سرعة الاستجابة للحالات الطارئة وتعزيز كفاءة الخدمات الطبية من خلال دمج عدة أنظمة متقدمة في بيئة واحدة.",
            "The system features an Emergency SOS module enabling users to send an instant distress request. It automatically determines their GPS coordinates and communicates with the nearest available medical facility, reducing response times and saving lives.": "يوفر النظام خاصية الطوارئ (SOS) التي تمكّن المستخدم من إرسال طلب استغاثة فوري، حيث يتم تحديد موقعه الجغرافي تلقائيًا والتواصل مع أقرب جهة طبية متاحة، مما يساهم في تقليل زمن الاستجابة وإنقاذ الأرواح.",
            "The platform also includes an integrated Blood Bank management module. This allows users to query blood group stock levels in hospitals and communicate directly with active donors, speeding up supply during critical shortages.": "كما يتضمن النظام وحدة متكاملة لإدارة بنك الدم، تتيح للمستخدمين الاستعلام عن كميات وفصائل الدم المتاحة في المستشفيات، بالإضافة إلى إمكانية التواصل المباشر مع المتبرعين، مما يسهم في تسريع توفير الدم في الحالات الحرجة.",
            "Additionally, the system supports periodic Health Monitoring through wearable integration (such as Smartwatches). It continuously tracks users' vitals, helping detect physiological changes early before emergencies arise.": "يدعم النظام أيضًا خاصية المراقبة الصحية الدورية من خلال التكامل مع الأجهزة القابلة للارتداء مثل الـ Smartwatch، حيث يتم تتبع المؤشرات الحيوية للمستخدم بشكل مستمر، مما يساعد على الكشف المبكر عن أي تغيرات صحية.",
            "Furthermore, the project features an offline Smart CPR Device designed to perform cardiac resuscitations independently of the digital platform. This device provides immediate intervention in critical environments even without an internet connection.": "إلى جانب ذلك، يشمل المشروع جهازًا ذكيًا مخصصًا لإجراء الإنعاش القلبي الرئوي (CPR)، كما هو موضح، والذي يعمل بشكل مستقل عن النظام الرقمي. يهدف هذا الجهاز إلى تقديم تدخل فوري في الحالات الحرجة دون الحاجة إلى اتصال بالنظام، مما يجعله فعالًا في البيئات المختلفة حتى في حالة انقطاع الاتصال.",
            "Overall, Cure Link combines digital solutions and smart medical devices to deliver a seamless system centered on speed, accuracy, and usability, enhancing healthcare quality and maximizing survival rates in emergencies.": "بشكل عام، يجمع Cure Link بين الحلول الرقمية والأجهزة الطبية الذكية لتقديم نظام متكامل يركز على السرعة، الدقة، وسهولة الاستخدام، مما يساهم في تحسين جودة الرعاية الصحية وتعزيز فرص إنقاذ المرضى في في الحلات الطارئة",
            "Cure Link combines digital solutions and smart medical devices to deliver a seamless system centered on speed, accuracy, and usability.": "بشكل عام، يجمع Cure Link بين الحلول الرقمية والأجهزة الطبية الذكية لتقديم نظام متكامل يركز على السرعة، الدقة، وسهولة الاستخدام.",
            "Innovative Healthcare Pillars": "أعمدة الرعاية الصحية المبتكرة",
            "About Cure Link": "حول كيور لينك",
            "Smart Emergency Response": "الاستجابة الذكية للطوارئ",
            "SOS Emergency System": "نظام طوارئ SOS",
            "Automatic GPS Detection": "تحديد الموقع الجغرافي تلقائيًا",
            "Fast Hospital Connection & Communication": "الاتصال السريع بالمستشفى والتواصل",
            "Smart Blood Bank Management": "الإدارة الذكية لبنك الدم",
            "Real-Time Availability Tracking": "تتبع التوفر في الوقت الفعلي",
            "Automated Donor Coordination": "التنسيق الآلي للمتبرعين",
            "Rapid Hospital Inventory Sync": "المزامنة السريعة لمخزون المستشفى",
            "Smart Health Monitoring": "المراقبة الصحية الذكية",
            "Smartwatch Wearable Integration": "تكامل ساعة اليد الذكية",
            "Continuous Vital Diagnostics": "التشخيص المستمر للمؤشرات الحيوية",
            "Early Anomaly Warning Systems": "أنظمة الإنذار المبكر بالاختلالات",
            "Smart CPR Device": "جهاز الإنعاش القلبي الرئوي الذكي",
            "Standalone Offline Intelligence": "الذكاء المستقل دون اتصال",
            "Precision Compressions Guidance": "توجيه الضغطات الدقيقة",
            "Massive Survival Rate Multiplier": "مضاعف هائل لمعدلات البقاء",
            "Our Vision": "رؤيتنا",
            "Our Mission": "رسالتنا",
            "Why Cure Link is Unique": "ما الذي يجعل كيور لينك فريدًا؟",
            "Faster Emergency Response": "استجابة أسرع للطوارئ",
            "Real-Time Monitoring": "المراقبة في الوقت الفعلي",
            "Smart Blood Network": "شبكة الدم الذكية",
            "Intelligent Medical Devices": "الأجهزة الطبية الذكية",
            "Advanced Healthcare Tech": "تقنيات الرعاية الصحية المتقدمة",
            "The Future of Smart Healthcare Starts Here": "مستقبل الرعاية الصحية الذكية يبدأ هنا",
            "Secure Portal Access": "الدخول الآمن للبوابة",
            "Consult Operations": "استشارة العمليات",
            "Clinical Dispatch": "الإرسال السريري",
            "Continuous Telemetry": "القياس المستمر عن بعد",
            "Operational Superiority": "التفوق التشغيلي",

            // Contact
            "GET IN TOUCH": "تواصل معنا",
            "We're Here to Help": "نحن هنا للمساعدة",
            "Our team is available 24/7 for technical support, partnership inquiries, and emergency response coordination.": "فريقنا متاح طوال أيام الأسبوع على مدار الساعة للدعم الفني والاستفسارات الشريكة وتنسيق الاستجابة لحالات الطوارئ.",
            "Send Message": "إرسال الرسالة",
            "Support Online": "الدعم متصل",
            "Response Queue: Under 5 mins. Live chat & hotlines fully active.": "وقت الانتظار: أقل من 5 دقائق. الدردشة الحية والخطوط الساخنة نشطة بالكامل.",
            "Global Emergency Centers": "مراكز الطوارئ العالمية",
            "Partner Network": "شبكة الشركاء",
            "206 El-Teseen St, New Cairo, Egypt": "٢٠٦ شارع التسعين، القاهرة الجديدة، مصر",

            // Signup Form Labels
            "Join Cure Link": "انضم إلى كيور لينك",
            "Create your clinical profile for instant emergency sync.": "أنشئ ملفك السريري للمزامنة الفورية في حالات الطوارئ.",
            "Full Name": "الاسم الكامل",
            "Email Address": "البريد الإلكتروني",
            "Blood Type": "فصيلة الدم",
            "Biometric Auth": "المصادقة البيومترية",
            "Sync Biometrics": "مزامنة البصمة",
            "Create Secure Profile": "إنشاء ملف تعريف آمن",
            "Scanning fingerprint...": "جاري مسح البصمة...",
            "Biometrics matched & encrypted!": "تمت مطابقة البصمة وتشفيرها!",
            "Scanning biometric ID...": "جاري فحص الهوية الطبية...",

            // Footer
            "Saving lives through intelligent healthcare integration. The future of emergency medical response is here.": "إنقاذ الأرواح من خلال دمج الرعاية الصحية الذكية. مستقبل الاستجابة الطبية للطوارئ هنا.",
            "Back to Home": "العودة للرئيسية",
            "2026 Cure Link Medical Systems.": "٢٠٢٦ أنظمة كيور لينك الطبية."
        };

        const reverseMap = {};
        for (let key in textMap) {
            reverseMap[textMap[key]] = key;
        }

        function walk(node) {
            if (node.nodeType === Node.TEXT_NODE) {
                const trimmed = node.nodeValue.trim();
                if (lang === 'ar') {
                    if (textMap[trimmed]) {
                        node.nodeValue = node.nodeValue.replace(trimmed, textMap[trimmed]);
                    }
                } else {
                    if (reverseMap[trimmed]) {
                        node.nodeValue = node.nodeValue.replace(trimmed, reverseMap[trimmed]);
                    }
                }
            } else {
                if (node.nodeName !== 'SCRIPT' && node.nodeName !== 'STYLE') {
                    node.childNodes.forEach(walk);
                }
            }
        }
        walk(document.body);

        // Also translate placeholders & button values
        document.querySelectorAll('input, select, textarea').forEach(el => {
            if (el.placeholder) {
                const trimmed = el.placeholder.trim();
                if (lang === 'ar' && textMap[trimmed]) {
                    el.placeholder = textMap[trimmed];
                } else if (lang === 'en' && reverseMap[trimmed]) {
                    el.placeholder = reverseMap[trimmed];
                }
            }
        });
    }

    // Expose translation function globally
    window.translateTextContent = translateTextContent;

    // ==========================================
    // 5. BIND WIDGET EVENT LISTENERS
    // ==========================================
    function bindWidgetListeners() {
        const themeBtn = document.getElementById('theme-toggle');
        const langBtn = document.getElementById('lang-toggle');
        const signupBtn = document.getElementById('signup-nav-btn');
        const closeBtn = document.getElementById('modal-close');
        const modal = document.getElementById('signup-modal');
        const bioBtn = document.getElementById('biometrics-btn');
        const bioBox = document.getElementById('biometrics-scanner-box');
        const bioText = bioBox ? bioBox.querySelector('.scanner-text') : null;
        const signupForm = document.getElementById('signup-form');

        // Theme Toggle Listener
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                document.body.classList.toggle('light-mode');
                const isLight = document.body.classList.contains('light-mode');
                localStorage.setItem('theme', isLight ? 'light' : 'dark');
                themeBtn.innerHTML = isLight ? `<i class="fas fa-sun"></i>` : `<i class="fas fa-moon"></i>`;
            });

            // Load saved theme
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme === 'light') {
                document.body.classList.add('light-mode');
                themeBtn.innerHTML = `<i class="fas fa-sun"></i>`;
            }
        }

        // Language Toggle Listener
        if (langBtn) {
            langBtn.addEventListener('click', () => {
                const currentLang = localStorage.getItem('lang') || 'en';
                const nextLang = currentLang === 'en' ? 'ar' : 'en';
                localStorage.setItem('lang', nextLang);
                langBtn.textContent = nextLang === 'en' ? 'AR' : 'EN';

                // Translate texts
                translateTextContent(nextLang);
            });

            // Load saved language
            const savedLang = localStorage.getItem('lang');
            if (savedLang === 'ar') {
                langBtn.textContent = 'EN';
                setTimeout(() => {
                    translateTextContent('ar');
                }, 200);
            }
        }

        // Modal triggers (disabled in favor of standalone auth page)

        if (closeBtn && modal) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
                if (bioBox) bioBox.style.display = 'none';
            });
        }

        // Close modal clicking outside
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    if (bioBox) bioBox.style.display = 'none';
                }
            });
        }

        // Biometric scanning simulation
        if (bioBtn && bioBox) {
            bioBtn.addEventListener('click', () => {
                bioBox.style.display = 'block';
                const lang = localStorage.getItem('lang') || 'en';
                bioText.textContent = lang === 'ar' ? 'جاري مسح البصمة الطبية...' : 'Scanning biometric ID...';
                bioText.style.color = 'var(--primary)';

                setTimeout(() => {
                    bioText.textContent = lang === 'ar' ? 'تمت مطابقة البصمة وتشفيرها!' : 'Biometrics matched & encrypted!';
                    bioText.style.color = '#00ff88';
                }, 2000);
            });
        }

        // Form Submit
        if (signupForm && modal) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const btnSubmit = signupForm.querySelector('button[type="submit"]');
                const origText = btnSubmit.textContent;
                const lang = localStorage.getItem('lang') || 'en';

                btnSubmit.textContent = lang === 'ar' ? 'جاري التشفير والمزامنة...' : 'Encrypting & Syncing...';
                btnSubmit.disabled = true;

                setTimeout(() => {
                    btnSubmit.textContent = lang === 'ar' ? 'تم إنشاء الملف السريري بنجاح!' : 'Clinical profile secured successfully!';
                    btnSubmit.style.background = '#00ff88';

                    setTimeout(() => {
                        modal.classList.remove('active');
                        signupForm.reset();
                        if (bioBox) bioBox.style.display = 'none';
                        btnSubmit.textContent = origText;
                        btnSubmit.disabled = false;
                        btnSubmit.style.background = '';
                    }, 1500);
                }, 1800);
            });
        }
    }

    bindWidgetListeners();

    // ==========================================
    // 6. GSAP & SCROLL TRIGGER ENGINE
    // ==========================================
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Section Reveal Animations
        const revealElements = document.querySelectorAll('.reveal');
        revealElements.forEach(el => {
            gsap.fromTo(el,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none none"
                    }
                }
            );
        });

        // Hover micro-animations on interactive glass cards
        const glassCards = document.querySelectorAll('.glass');
        glassCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, { y: -5, duration: 0.3, ease: "power2.out" });
            });
            card.addEventListener('mouseleave', () => {
                gsap.to(card, { y: 0, duration: 0.3, ease: "power2.out" });
            });
        });
    } else {
        const revealElements = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.15 });
        revealElements.forEach(el => observer.observe(el));
    }

    // ==========================================
    // 7. STATS COUNTERS
    // ==========================================
    const counters = document.querySelectorAll('.counter');
    const triggerCounter = (el) => {
        const target = +el.getAttribute('data-target');
        const countData = { val: 0 };
        if (typeof gsap !== 'undefined') {
            gsap.to(countData, {
                val: target,
                duration: 2,
                ease: "power2.out",
                onUpdate: () => {
                    el.innerText = Math.ceil(countData.val) + (target >= 1000 && target !== 15000 ? "+" : (target === 99 ? "%" : ""));
                }
            });
        } else {
            const increment = target / 80;
            const updateCount = () => {
                const current = +el.innerText.replace(/[+%]/g, '');
                if (current < target) {
                    el.innerText = Math.ceil(current + increment);
                    setTimeout(updateCount, 25);
                } else {
                    el.innerText = target + (target >= 1000 && target !== 15000 ? "+" : (target === 99 ? "%" : ""));
                }
            };
            updateCount();
        }
    };

    if (typeof ScrollTrigger !== 'undefined') {
        counters.forEach(counter => {
            ScrollTrigger.create({
                trigger: counter,
                start: "top 90%",
                onEnter: () => triggerCounter(counter),
                once: true
            });
        });
    } else {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    triggerCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(c => counterObserver.observe(c));
    }

    // ==========================================
    // 8. LIVE HEART RATE ECG CANVAS ANIMATION
    // ==========================================
    const ecgCanvas = document.getElementById('hero-ecg');
    if (ecgCanvas) {
        const ctx = ecgCanvas.getContext('2d');
        let width = ecgCanvas.width = ecgCanvas.offsetWidth;
        let height = ecgCanvas.height = ecgCanvas.offsetHeight;
        let points = [];
        let xVal = 0;

        window.addEventListener('resize', () => {
            if (ecgCanvas.offsetWidth) {
                width = ecgCanvas.width = ecgCanvas.offsetWidth;
                height = ecgCanvas.height = ecgCanvas.offsetHeight;
            }
        });

        function drawECG() {
            ctx.clearRect(0, 0, width, height);
            ctx.beginPath();
            ctx.strokeStyle = '#00D9FF';
            ctx.lineWidth = 3;
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#00D9FF';

            let yVal = height / 2;
            const mod = xVal % 120;

            if (mod > 40 && mod < 46) {
                yVal = height / 2 - 8;
            } else if (mod >= 46 && mod < 50) {
                yVal = height / 2;
            } else if (mod === 50) {
                yVal = height / 2 + 10;
            } else if (mod > 50 && mod < 54) {
                yVal = height / 2 - 50;
            } else if (mod >= 54 && mod < 58) {
                yVal = height / 2 + 40;
            } else if (mod >= 58 && mod < 64) {
                yVal = height / 2 - 15;
            } else if (mod >= 64 && mod < 70) {
                yVal = height / 2;
            }

            points.push({ x: width, y: yVal });
            if (points.length > Math.ceil(width / 1.2)) points.shift();

            for (let i = 0; i < points.length; i++) {
                points[i].x -= 1.2;
                if (i === 0) ctx.moveTo(points[i].x, points[i].y);
                else ctx.lineTo(points[i].x, points[i].y);
            }

            ctx.stroke();
            xVal += 0.9;
            requestAnimationFrame(drawECG);
        }
        drawECG();
    }

    // ==========================================
    // 9. SOS BUTTON BROADCAST SIMULATION
    // ==========================================
    const sosBtn = document.getElementById('sos-main-btn');
    const sosStatus = document.getElementById('sos-status');
    if (sosBtn && sosStatus) {
        let pressTimer;
        let isSOSActive = false;

        sosBtn.addEventListener('mousedown', startPress);
        sosBtn.addEventListener('touchstart', startPress);
        sosBtn.addEventListener('mouseup', cancelPress);
        sosBtn.addEventListener('mouseleave', cancelPress);
        sosBtn.addEventListener('touchend', cancelPress);

        function startPress(e) {
            if (isSOSActive) return;
            e.preventDefault();

            sosBtn.style.transform = 'scale(0.95)';
            const lang = localStorage.getItem('lang') || 'en';
            sosStatus.innerHTML = lang === 'ar' ?
                '<p style="color: var(--danger);"><i class="fas fa-spinner fa-spin"></i> جاري تفعيل أجهزة استشعار الطوارئ...</p>' :
                '<p style="color: var(--danger);"><i class="fas fa-spinner fa-spin"></i> ENGAGING EMERGENCY SENSORS...</p>';
            sosStatus.classList.add('danger-glow-border');

            pressTimer = setTimeout(triggerSOS, 1500);
        }

        function cancelPress() {
            clearTimeout(pressTimer);
            if (!isSOSActive) {
                sosBtn.style.transform = 'scale(1)';
                const lang = localStorage.getItem('lang') || 'en';
                sosStatus.innerHTML = lang === 'ar' ?
                    '<p style="color: var(--text-dim);"><i class="fas fa-circle-info"></i> اضغط مع الاستمرار لمدة ثانيتين للتنشيط</p>' :
                    '<p style="color: var(--text-dim);"><i class="fas fa-circle-info"></i> Press and hold for 2 seconds to activate</p>';
                sosStatus.classList.remove('danger-glow-border');
            }
        }

        function triggerSOS() {
            isSOSActive = true;
            sosBtn.style.transform = 'scale(1.1)';
            sosBtn.style.background = 'radial-gradient(circle, #00ff88, #008844)';
            sosBtn.style.boxShadow = '0 0 100px rgba(0, 255, 136, 0.8)';
            sosBtn.style.borderColor = 'rgba(0, 255, 136, 0.4)';

            const lang = localStorage.getItem('lang') || 'en';
            sosBtn.textContent = lang === 'ar' ? 'نشط' : 'ACTIVE';

            sosStatus.classList.remove('danger-glow-border');
            sosStatus.style.borderColor = 'rgba(0, 255, 136, 0.4)';
            sosStatus.style.boxShadow = '0 0 25px rgba(0, 255, 136, 0.15)';

            sosStatus.innerHTML = lang === 'ar' ?
                '<p style="color: var(--success);"><i class="fas fa-satellite-dish"></i> جاري بث الإشارة: تمت المزامنة مع الشبكات المتعددة</p>' :
                '<p style="color: var(--success);"><i class="fas fa-satellite-dish"></i> SIGNAL TRANSMITTING: MULTI-NET SYNCED</p>';

            setTimeout(() => {
                sosStatus.innerHTML = lang === 'ar' ?
                    '<p style="color: var(--success);"><i class="fas fa-location-dot"></i> تم تحديد الإحداثيات: 37.7749° شمالاً، 122.4194° غرباً</p>' :
                    '<p style="color: var(--success);"><i class="fas fa-location-dot"></i> COORDINATES ACQUIRED: 37.7749° N, 122.4194° W</p>';

                if (typeof window.triggerRadarSignal === 'function') {
                    window.triggerRadarSignal(37.7749, -122.4194);
                }

                setTimeout(() => {
                    sosStatus.innerHTML = lang === 'ar' ?
                        '<p style="color: var(--success);"><i class="fas fa-truck-medical"></i> تم توجيه سيارة الإسعاف: الوقت المتوقع ٣ دقائق</p>' :
                        '<p style="color: var(--success);"><i class="fas fa-truck-medical"></i> AMBULANCE ROUTED: ETA 3 MINUTES</p>';
                }, 2500);
            }, 2500);
        }
    }

    // ==========================================
    // 10. LEAFLET INTERACTIVE CYBER MAP (Contact)
    // ==========================================
    const mapContainer = document.getElementById('contact-map');
    if (mapContainer && typeof L !== 'undefined') {
        const map = L.map('contact-map', {
            center: [30.0444, 31.2357],
            zoom: 11,
            zoomControl: false,
            attributionControl: false
        });

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            maxZoom: 20
        }).addTo(map);

        L.control.zoom({ position: 'topright' }).addTo(map);

        const clinicHubs = [
            { name: "Cairo Central Emergency Hub", nameAr: "مركز طوارئ القاهرة الرئيسي", coords: [30.0444, 31.2357], type: "HQ Center", typeAr: "المركز الرئيسي", ems: "8 active units", emsAr: "٨ وحدات نشطة" },
            { name: "Giza Partner Clinic", nameAr: "عيادة شريك الجيزة", coords: [30.0131, 31.2089], type: "Emergency Wing", typeAr: "جناح الطوارئ", ems: "5 active units", emsAr: "٥ وحدات نشطة" },
            { name: "Heliopolis Emergency Station", nameAr: "محطة طوارئ مصر الجديدة", coords: [30.1018, 31.3438], type: "Emergency Wing", typeAr: "جناح الطوارئ", ems: "4 active units", emsAr: "٤ وحدات نشطة" },
            { name: "New Cairo Medical Warehouse", nameAr: "مستودع القاهرة الجديدة الطبي", coords: [30.0270, 31.4913], type: "Blood Depository", typeAr: "مستودع الدم الذكي", ems: "3 active units", emsAr: "٣ وحدات نشطة" },
            { name: "Maadi Clinical Station", nameAr: "محطة المعادي السريرية", coords: [29.9602, 31.2569], type: "Satellite Station", typeAr: "محطة فرعية", ems: "2 active units", emsAr: "وحدتان نشطتان" }
        ];

        clinicHubs.forEach(hub => {
            const neonIcon = L.divIcon({
                className: 'custom-div-icon',
                html: `<div style="width: 20px; height: 20px; background-color: var(--primary); border: 2px solid #fff; border-radius: 50%; box-shadow: 0 0 15px var(--primary); animation: heartBeat 3.5s infinite;"></div>`,
                iconSize: [20, 20],
                iconAnchor: [10, 10]
            });

            const marker = L.marker(hub.coords, { icon: neonIcon }).addTo(map);

            marker.bindPopup(() => {
                const lang = localStorage.getItem('lang') || 'en';
                const title = lang === 'ar' ? hub.nameAr : hub.name;
                const role = lang === 'ar' ? hub.typeAr : hub.type;
                const emsInfo = lang === 'ar' ? hub.emsAr : hub.ems;
                return `
                    <div style="font-family: 'Tajawal', 'Inter', sans-serif; background: rgba(10,38,71,0.9); border: 1px solid var(--primary); border-radius: 12px; padding: 15px; color: #fff; min-width: 200px; text-align: ${lang === 'ar' ? 'right' : 'left'};">
                        <div style="font-weight: 700; color: var(--primary); margin-bottom: 5px; font-family: 'Outfit';">${title}</div>
                        <div style="font-size: 0.75rem; color: var(--text-dim); margin-bottom: 8px;">${lang === 'ar' ? 'الدور' : 'Role'}: ${role}</div>
                        <div style="font-size: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 5px; color: var(--success); flex-direction: ${lang === 'ar' ? 'row-reverse' : 'row'};">
                            <i class="fas fa-truck-medical"></i> <span>${lang === 'ar' ? 'حالة الإرسال' : 'Dispatch'}: ${emsInfo}</span>
                        </div>
                    </div>
                `;
            }, {
                closeButton: false,
                className: 'neon-popup'
            });
        });
    }

    // ==========================================
    // 2D CANVAS ECG HEARTBEAT BACKGROUND
    // ==========================================
    function setupEcgBackground() {
        let ecgCanvas = document.getElementById('ecg-bg');
        if (!ecgCanvas) {
            ecgCanvas = document.createElement('canvas');
            ecgCanvas.id = 'ecg-bg';
            ecgCanvas.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100vh; z-index:-1; pointer-events:none;';
            document.body.appendChild(ecgCanvas);
        }



        let sosStrobe = document.getElementById('sos-strobe');
        if (!sosStrobe) {
            sosStrobe = document.createElement('div');
            sosStrobe.id = 'sos-strobe';
            sosStrobe.style.cssText = 'position:fixed; inset:0; background:rgba(255,55,95,0.04); opacity:0; pointer-events:none; z-index:9999;';
            document.body.appendChild(sosStrobe);
        }

        let overlay = document.getElementById('heartbeat-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'heartbeat-overlay';
            document.body.appendChild(overlay);
        }

        const ctx = ecgCanvas.getContext('2d');
        let BPM = 72;
        let beatPhase = 0;
        let beatCount = 0;
        let glowAlpha = 0;
        let scanX = 0;
        let scanlineX = 0;
        let W = window.innerWidth;
        let H = window.innerHeight;
        let centerY = H * 0.52;
        let amplitude = H * 0.32;
        let yValues = new Array(Math.ceil(W));
        
        window.ecgClock = {
            get phase() { return beatPhase; },
            get beat() { return beatCount; },
            get bpm() { return BPM; },
            set bpm(val) { 
                BPM = val;
                const bpmText = document.getElementById('hud-bpm-text');
                if (bpmText) bpmText.textContent = val + ' BPM';
            }
        };

        function ecgPoint(t) {
            t = t % 1;
            if (t < 0.05)  return 0;
            if (t < 0.10)  return 0.08 * Math.sin((t-0.05)/0.05 * Math.PI);
            if (t < 0.15)  return 0;
            if (t < 0.175) return -0.12 * ((t-0.15)/0.025);
            if (t < 0.20)  return -0.12 + 1.12*((t-0.175)/0.025);
            if (t < 0.225) return 1.0 - 1.35*((t-0.20)/0.025);
            if (t < 0.25)  return -0.35 + 0.35*((t-0.225)/0.025);
            if (t < 0.35)  return 0.28 * Math.sin((t-0.25)/0.10 * Math.PI);
            return 0;
        }

        function crossed(prev, current, target) {
            if (prev <= current) return prev <= target && target < current;
            else return prev <= target || target < current;
        }

        function triggerVignetteFlash() {
            const isSOS = window.location.pathname.toLowerCase().includes('sos');
            const isLight = document.body.classList.contains('light-mode');
            const edgeColor = isLight ? '240, 244, 248' : '1, 5, 12';
            const intensity = isSOS ? 0.32 : 0.12;
            overlay.style.transition = 'none';
            overlay.style.background = `radial-gradient(circle, transparent 30%, rgba(255, 55, 95, ${intensity}) 75%, rgba(${edgeColor}, ${isSOS ? 0.75 : 0.55}) 100%)`;
            overlay.offsetHeight;
            overlay.style.transition = 'background 0.35s ease';
            overlay.style.background = `radial-gradient(circle, transparent 40%, rgba(255, 55, 95, ${isSOS ? 0.18 : 0}) 80%, rgba(${edgeColor}, ${isSOS ? 0.75 : 0.55}) 100%)`;

            const logo = document.querySelector('.logo i');
            if (logo) {
                logo.classList.add('logo-beat');
                setTimeout(() => logo.classList.remove('logo-beat'), 150);
            }

            if (window.location.pathname.toLowerCase().includes('sos')) {
                const strobe = document.getElementById('sos-strobe');
                if (strobe) {
                    strobe.style.transition = 'none';
                    strobe.style.opacity = '1';
                    strobe.offsetHeight;
                    strobe.style.transition = 'opacity 0.4s ease';
                    strobe.style.opacity = '0';
                }
            }

            const bpmDot = document.getElementById('hud-bpm-dot');
            if (bpmDot) {
                bpmDot.style.opacity = '1';
                setTimeout(() => bpmDot.style.opacity = '0.2', 200);
            }
        }

        function getPhaseAtX(x) {
            let timeDiff = (scanX - x) / 120;
            if (timeDiff < 0) timeDiff = (scanX + W - x) / 120;
            const BEAT = 60 / BPM;
            let p = (beatPhase - timeDiff / BEAT) % 1;
            if (p < 0) p += 1;
            return p;
        }

        function resizeCanvas() {
            W = ecgCanvas.width = window.innerWidth;
            H = ecgCanvas.height = window.innerHeight;
            centerY = H * 0.52;
            amplitude = H * 0.32;
            if (scanX >= W) scanX = 0;
            const oldYValues = yValues;
            yValues = new Array(Math.ceil(W));
            for (let i = 0; i < W; i++) {
                if (oldYValues && oldYValues[i] !== undefined) yValues[i] = oldYValues[i];
            }
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        function initBpmFromPage() {
            const path = window.location.pathname.toLowerCase();
            if (path.includes('sos')) BPM = 140;
            else if (path.includes('bloodbank')) BPM = 72;
            else if (path.includes('monitoring')) BPM = 65;
            else if (path.includes('cpr')) BPM = 100;
            else BPM = 72;
            window.ecgClock.bpm = BPM;
        }
        initBpmFromPage();

        setInterval(() => {
            const spo2El = document.getElementById('hud-spo2');
            if (spo2El) spo2El.textContent = (97 + Math.floor(Math.random() * 3)) + '%';
        }, 800);

        let lastTime = performance.now();
        let lastBeatPhase = 0;

        function loop(timestamp) {
            requestAnimationFrame(loop);
            let dt = (timestamp - lastTime) / 1000;
            lastTime = timestamp;
            if (dt > 0.05) dt = 0.05;
            const BEAT_DURATION = 60 / BPM;
            const prevBeatPhase = lastBeatPhase;
            beatPhase += dt / BEAT_DURATION;
            if (beatPhase >= 1.0) { beatPhase -= 1.0; beatCount++; }
            if (crossed(prevBeatPhase, beatPhase, 0.20)) { glowAlpha = 1.0; triggerVignetteFlash(); }
            lastBeatPhase = beatPhase;
            if (glowAlpha > 0) { glowAlpha -= dt * 2.5; if (glowAlpha < 0) glowAlpha = 0; }

            const isSOSPage = window.location.pathname.toLowerCase().includes('sos');
            const isLightMode = document.body.classList.contains('light-mode');
            const hudEl = document.getElementById('ecg-hud');
            if (hudEl) {
                const labelColor = isLightMode ? '#4c5d73' : '#1e4d6b';
                const valueColor = isLightMode ? 'var(--primary)' : '#00f5d4';
                hudEl.querySelectorAll('.hud-label').forEach(el => el.style.color = labelColor);
                hudEl.querySelectorAll('#hud-spo2, .hud-nibp, .hud-temp').forEach(el => el.style.color = valueColor);
            }

            ctx.fillStyle = isLightMode ? '#f0f4f8' : '#020d1f';
            ctx.fillRect(0, 0, W, H);
            ctx.strokeStyle = isLightMode ? 'rgba(2,128,144,0.08)' : (isSOSPage ? 'rgba(255,55,95,0.08)' : 'rgba(0,180,160,0.10)');
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            for (let x = 0; x < W; x += 12) if (x % 60 !== 0) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
            for (let y = 0; y < H; y += 12) if (y % 60 !== 0) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
            ctx.stroke();
            ctx.strokeStyle = isLightMode ? 'rgba(2,128,144,0.18)' : (isSOSPage ? 'rgba(255,55,95,0.15)' : 'rgba(0,180,160,0.20)');
            ctx.beginPath();
            for (let x = 0; x < W; x += 60) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
            for (let y = 0; y < H; y += 60) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
            ctx.stroke();

            const prevScanX = scanX;
            scanX += 120 * dt;
            if (scanX >= W) scanX -= W;
            let startX = Math.floor(prevScanX);
            let endX = Math.floor(scanX);
            if (endX < startX) {
                for (let x = startX; x < W; x++) yValues[x] = centerY - ecgPoint(getPhaseAtX(x)) * amplitude;
                for (let x = 0; x <= endX; x++) yValues[x] = centerY - ecgPoint(getPhaseAtX(x)) * amplitude;
            } else {
                for (let x = startX; x <= endX; x++) yValues[x] = centerY - ecgPoint(getPhaseAtX(x)) * amplitude;
            }
            for (let g = 0; g < 40; g++) {
                const clearX = (Math.floor(scanX) + g) % Math.ceil(W);
                yValues[clearX] = undefined;
            }
            scanlineX += dt * 150;
            if (scanlineX >= W + 100) scanlineX = -100;
            ctx.beginPath();
            const grad = ctx.createLinearGradient(scanlineX - 30, 0, scanlineX + 30, 0);
            grad.addColorStop(0, 'rgba(0,245,212,0)');
            grad.addColorStop(0.5, isLightMode ? 'rgba(2,128,144,0.02)' : 'rgba(0,245,212,0.03)');
            grad.addColorStop(1, 'rgba(0,245,212,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, W, H);
            ctx.fillStyle = isLightMode ? 'rgba(240,244,248,0.75)' : 'rgba(2,13,31,0.75)';
            if (scanX + 40 > W) { ctx.fillRect(scanX, 0, W - scanX, H); ctx.fillRect(0, 0, (scanX + 40) - W, H); }
            else ctx.fillRect(scanX, 0, 40, H);
            ctx.beginPath();
            ctx.strokeStyle = isLightMode ? '#028090' : '#00f5d4';
            ctx.lineWidth = 2;
            ctx.shadowColor = isLightMode ? 'rgba(2,128,144,0.45)' : 'rgba(0,245,212,0.45)';
            ctx.shadowBlur = (isSOSPage ? 20 : 10) + glowAlpha * 18;
            let drawing = false;
            for (let x = 0; x < W; x++) {
                if (yValues[x] !== undefined) {
                    if (!drawing) { ctx.moveTo(x, yValues[x]); drawing = true; }
                    else ctx.lineTo(x, yValues[x]);
                } else drawing = false;
            }
            ctx.stroke();
            ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.arc(Math.floor(scanX), centerY - ecgPoint(beatPhase) * amplitude, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.shadowColor = '#ffffff';
            ctx.shadowBlur = 12;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        requestAnimationFrame(loop);
    }

    function setupLocalCanvas(containerId, initFn, updateFn) {
        const container = document.getElementById(containerId);
        if (!container) return;

        // Clean any existing canvas to avoid multiple renders
        container.innerHTML = '';

        const canvas = document.createElement('canvas');
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.display = 'block';
        container.appendChild(canvas);

        const scene = new THREE.Scene();
        
        const rect = container.getBoundingClientRect();
        const width = rect.width || container.clientWidth || 300;
        const height = rect.height || container.clientHeight || 300;

        const renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            alpha: true,
            antialias: true
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        camera.position.z = 8;

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
        dirLight.position.set(5, 5, 5);
        scene.add(dirLight);

        const initResult = initFn(scene);
        let targetGroup;
        if (initResult && initResult.group) {
            targetGroup = initResult.group;
        } else {
            targetGroup = initResult;
        }

        if (targetGroup) {
            scene.add(targetGroup);
        }

        function resize() {
            const r = container.getBoundingClientRect();
            const w = r.width || container.clientWidth || 300;
            const h = r.height || container.clientHeight || 300;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        }

        const resizeObserver = new ResizeObserver(() => {
            resize();
        });
        resizeObserver.observe(container);

        let startTime = performance.now();
        function animate(time) {
            requestAnimationFrame(animate);
            if (updateFn) {
                updateFn(initResult, time - startTime);
            }
            renderer.render(scene, camera);
        }
        requestAnimationFrame(animate);
    }

    function setupLocalThreeElements() {
        // Local 3D elements disabled as requested
    }

    // setupEcgBackground();
    if (typeof THREE !== 'undefined') {
        setupLocalThreeElements();
    }
});
