import re

def search_ecg():
    files = ['index.html', 'donor-dashboard.html']
    out_path = r'c:\Users\HP\Desktop\editing web 2\1\res.txt'
    
    with open(out_path, 'w', encoding='utf-8') as out_f:
        def log(msg):
            print(msg)
            out_f.write(msg + '\n')
            
        for fn in files:
            log(f"\n=== Searching in {fn} ===")
            try:
                with open(fn, 'r', encoding='utf-8') as f:
                    content = f.read()
                log(f"Length of {fn}: {len(content)}")
                
                # Let's search for ECG draw loop / points
                lines = content.splitlines()
                for i, line in enumerate(lines, 1):
                    if 'points' in line.lower() or 'ecg' in line.lower() or 'telemetry' in line.lower():
                        if any(term in line for term in ['points.length', 'pointsHero.length', 'length >', 'shift', 'wHero', 'canvas']):
                            log(f"Line {i}: {line.strip()}")
            except Exception as e:
                log(f"Error reading {fn}: {e}")

if __name__ == '__main__':
    search_ecg()
