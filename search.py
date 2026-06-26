import os

workspace = r"c:\Users\HP\Desktop\editing web 2\1"
os.chdir(workspace)

files = [f for f in os.listdir('.') if f.endswith('.html') or f.endswith('.js')]

for f in files:
    content = open(f, 'r', encoding='utf-8', errors='ignore').read()
    print(f"File: {f}")
    for line_num, line in enumerate(content.splitlines(), 1):
        if 'canvas' in line.lower() or 'three' in line.lower() or 'webgl' in line.lower() or 'scene' in line.lower() or 'renderer' in line.lower() or '3d' in line.lower():
            if len(line.strip()) < 120:
                print(f"  {line_num}: {line.strip()}")
