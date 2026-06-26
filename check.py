import re

def search_files():
    f_path = r'c:\Users\HP\Desktop\editing web 2\1\donor-dashboard.html'
    dash_path = r'c:\Users\HP\Desktop\editing web 2\1\dashboard.html'
    out_path = r'c:\Users\HP\Desktop\editing web 2\1\res.txt'
    
    with open(out_path, 'w', encoding='utf-8') as out_f:
        def log(msg):
            print(msg)
            out_f.write(msg + '\n')
            
        # 1. Search in donor-dashboard.html
        try:
            with open(f_path, 'r', encoding='utf-8') as f:
                content = f.read()
            log(f"Donor dashboard loaded. Length: {len(content)}")
            
            # Find all occurrences of '</style>'
            style_closes = [m.start() for m in re.finditer(r'</style>', content, re.IGNORECASE)]
            log(f"Donor dashboard </style> indices: {style_closes}")
            for idx in style_closes:
                # print 5 lines before and after
                before = content[:idx].splitlines()[-5:]
                after = content[idx:].splitlines()[:5]
                log(f"Around index {idx} (line {len(content[:idx].splitlines())}):")
                log("BEFORE:")
                for l in before: log("  " + l)
                log("AFTER:")
                for l in after: log("  " + l)
                
            # Find where setting-toggle active is
            idx = content.find('.setting-toggle.active')
            if idx != -1:
                log(f"Found .setting-toggle.active in donor-dashboard at line {len(content[:idx].splitlines())}")
                log("Context:")
                for l in content[idx:idx+500].splitlines()[:10]:
                    log("  " + l)
        except Exception as e:
            log(f"Error checking donor-dashboard: {e}")
            
        # 2. Search in dashboard.html
        try:
            with open(dash_path, 'r', encoding='utf-8') as f:
                dash_content = f.read()
            log(f"Dashboard loaded. Length: {len(dash_content)}")
            idx = dash_content.find('.setting-toggle.active')
            if idx != -1:
                log(f"Found .setting-toggle.active in dashboard.html at line {len(dash_content[:idx].splitlines())}")
                log("Context:")
                for l in dash_content[idx:idx+500].splitlines()[:10]:
                    log("  " + l)
        except Exception as e:
            log(f"Error checking dashboard: {e}")

if __name__ == '__main__':
    search_files()
