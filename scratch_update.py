import os

files = [
    r"c:\Users\HP\Desktop\editing web 2\1\dashboard-vitals.html",
    r"c:\Users\HP\Desktop\editing web 2\1\dashboard-sos.html",
    r"c:\Users\HP\Desktop\editing web 2\1\dashboard-logs.html",
    r"c:\Users\HP\Desktop\editing web 2\1\donor-dashboard.html",
    r"c:\Users\HP\Desktop\editing web 2\1\registry-dashboard.html"
]

target_switch = """        // --- Dropdown console mode switches ---
        function switchConsoleMode(val) {
            if (val === 'donor') {
                window.location.href = 'bloodbank.html';
            } else if (val === 'service') {
                window.location.href = 'monitoring.html';
            }
        }

        function selectConsoleMode(val, label, e) {
            if (e) {
                e.preventDefault();
                e.stopPropagation();
            }
            const activeEl = document.getElementById('active-console-mode');
            if (activeEl) activeEl.innerText = label;
            closeAllDropdowns();
            
            if (val === 'donor') {
                window.location.href = 'bloodbank.html';
            } else if (val === 'service') {
                window.location.href = 'monitoring.html';
            } else if (val === 'emergency') {
                window.location.href = 'dashboard.html';
            }
        }"""

replacement_switch = """        // --- Dropdown console mode switches ---
        function switchConsoleMode(val) {
            if (val === 'donor') {
                window.location.href = 'donor-dashboard.html';
            } else if (val === 'service') {
                window.location.href = 'registry-dashboard.html';
            } else if (val === 'emergency') {
                window.location.href = 'dashboard.html';
            }
        }

        function selectConsoleMode(val, label, e) {
            if (e) {
                e.preventDefault();
                e.stopPropagation();
            }
            const activeEl = document.getElementById('active-console-mode');
            if (activeEl) activeEl.innerText = label;
            closeAllDropdowns();
            
            if (val === 'donor') {
                window.location.href = 'donor-dashboard.html';
            } else if (val === 'service') {
                window.location.href = 'registry-dashboard.html';
            } else if (val === 'emergency') {
                window.location.href = 'dashboard.html';
            }
        }"""

target_lang_toggle = """        function toggleLanguageSetting(btn, e) {
            e.stopPropagation();
            const nextLang = btn.innerText === 'EN' ? 'ar' : 'en';
            btn.innerText = nextLang.toUpperCase();
            localStorage.setItem('lang', nextLang);
            if (typeof translateTextContent === 'function') {
                translateTextContent(nextLang);
            }
            if (audioEnabled) playMetronomeTick();
        }"""

replacement_lang_toggle = """        function toggleLanguageSetting(btn, e) {
            e.stopPropagation();
            const currentLang = localStorage.getItem('lang') || 'en';
            const nextLang = currentLang === 'en' ? 'ar' : 'en';
            btn.innerText = nextLang.toUpperCase();
            btn.classList.toggle('active', nextLang === 'ar');
            localStorage.setItem('lang', nextLang);
            if (typeof window.translateTextContent === 'function') {
                window.translateTextContent(nextLang);
            }
            if (audioEnabled) playMetronomeTick();
        }"""

target_lang_loader = """            // Load and apply Language Mode
            const savedLang = localStorage.getItem('lang') || 'en';
            const langBtn = document.getElementById('setting-lang-btn');
            if (langBtn) {
                langBtn.innerText = savedLang.toUpperCase();
            }
            if (typeof translateTextContent === 'function') {
                translateTextContent(savedLang);
            }"""

replacement_lang_loader = """            // Load and apply Language Mode
            const savedLang = localStorage.getItem('lang') || 'en';
            const langBtn = document.getElementById('setting-lang-btn');
            if (langBtn) {
                langBtn.innerText = savedLang.toUpperCase();
                langBtn.classList.toggle('active', savedLang === 'ar');
            }
            if (typeof window.translateTextContent === 'function') {
                window.translateTextContent(savedLang);
            }"""

for f in files:
    if os.path.exists(f):
        print(f"Processing {f}...")
        with open(f, 'r', encoding='utf-8') as file:
            content = file.read()
        
        content_norm = content.replace('\\r\\n', '\\n')
        target_switch_norm = target_switch.replace('\\r\\n', '\\n')
        replacement_switch_norm = replacement_switch.replace('\\r\\n', '\\n')
        target_lang_toggle_norm = target_lang_toggle.replace('\\r\\n', '\\n')
        replacement_lang_toggle_norm = replacement_lang_toggle.replace('\\r\\n', '\\n')
        target_lang_loader_norm = target_lang_loader.replace('\\r\\n', '\\n')
        replacement_lang_loader_norm = replacement_lang_loader.replace('\\r\\n', '\\n')
        
        # also normalize normal line endings in file content
        content_norm = content.replace('\r\n', '\n')
        target_switch_norm = target_switch.replace('\r\n', '\n')
        replacement_switch_norm = replacement_switch.replace('\r\n', '\n')
        target_lang_toggle_norm = target_lang_toggle.replace('\r\n', '\n')
        replacement_lang_toggle_norm = replacement_lang_toggle.replace('\r\n', '\n')
        target_lang_loader_norm = target_lang_loader.replace('\r\n', '\n')
        replacement_lang_loader_norm = replacement_lang_loader.replace('\r\n', '\n')
        
        updated = False
        if target_switch_norm in content_norm:
            content_norm = content_norm.replace(target_switch_norm, replacement_switch_norm)
            updated = True
        else:
            print(f"  Warning: target_switch not found in {f}")
            
        if target_lang_toggle_norm in content_norm:
            content_norm = content_norm.replace(target_lang_toggle_norm, replacement_lang_toggle_norm)
            updated = True
        else:
            print(f"  Warning: target_lang_toggle not found in {f}")
            
        if target_lang_loader_norm in content_norm:
            content_norm = content_norm.replace(target_lang_loader_norm, replacement_lang_loader_norm)
            updated = True
        else:
            print(f"  Warning: target_lang_loader not found in {f}")
            
        if updated:
            with open(f, 'w', encoding='utf-8') as file:
                file.write(content_norm.replace('\n', '\r\n'))
            print(f"  Successfully updated {f}")
        else:
            print(f"  No updates applied to {f}")
    else:
        print(f"File not found: {f}")
