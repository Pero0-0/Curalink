import os

# Change working directory to target workspace
os.chdir(r"c:\Users\HP\Desktop\editing web 2\1")

# 1. Update style.css
css_path = "style.css"
if os.path.exists(css_path):
    print("Updating style.css variables and border radius...")
    with open(css_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Target root block
    target_root = """:root {
    --primary: #00F5D4;
    /* Electric Mint Cyan Glow */
    --primary-rgb: 0, 245, 212;
    --secondary: #0A84FF;
    /* Electric Tech Blue */
    --secondary-rgb: 10, 132, 255;
    --accent: #00F5D4;
    --bg-dark: #030a16;
    /* Clean deep space clinical blue */
    --bg-darker: #01050c;
    /* Deep pitch clinical black */
    --text-main: #f3f4f6;
    /* sterile soft medical gray/white */
    --text-dim: #9ca3af;
    /* soft steel silver */
    --glass: rgba(10, 38, 71, 0.35);
    /* professional semi-transparent glass */
    --glass-heavy: rgba(3, 10, 22, 0.8);
    --glass-border: rgba(0, 245, 212, 0.15);
    --danger: #FF375F;
    /* iOS-style premium surgical red/pink */
    --success: #30D158;
    /* iOS-style vibrant green */
    --card-shadow: 0 20px 50px rgba(0, 0, 0, 0.45), inset 0 0 20px rgba(0, 245, 212, 0.05);
    --transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}"""

    replacement_root = """:root {
    --primary: #66F2C1;
    /* Hybrid Mint Green */
    --primary-rgb: 102, 242, 193;
    --secondary: #00C8FF;
    /* Hybrid Cyan */
    --secondary-rgb: 0, 200, 255;
    --accent: #66F2C1;
    --bg-dark: #0B0F14;
    /* Slate Black Console Main */
    --bg-darker: #06090D;
    /* Slate Black Sidebar */
    --text-main: #f3f4f6;
    /* sterile soft medical gray/white */
    --text-dim: #9ca3af;
    /* soft steel silver */
    --glass: rgba(16, 22, 31, 0.75);
    /* Console Glass Card Background */
    --glass-heavy: rgba(6, 9, 13, 0.95);
    --glass-border: rgba(0, 200, 255, 0.12);
    --danger: #FF375F;
    /* iOS-style premium surgical red/pink */
    --success: #30D158;
    /* iOS-style vibrant green */
    --card-shadow: 0 20px 50px rgba(0, 0, 0, 0.45), inset 0 0 20px rgba(102, 242, 193, 0.05);
    --transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}"""

    content_norm = content.replace('\r\n', '\n')
    target_root_norm = target_root.replace('\r\n', '\n')
    replacement_root_norm = replacement_root.replace('\r\n', '\n')
    
    if target_root_norm in content_norm:
        content_norm = content_norm.replace(target_root_norm, replacement_root_norm)
    else:
        print("Warning: root variables target not matched exactly in style.css!")
        
    # Replace glass border radius in CSS
    content_norm = content_norm.replace('border-radius: 24px;', 'border-radius: 16px;')
    content_norm = content_norm.replace('border-radius: 28px;', 'border-radius: 16px;')
    
    with open(css_path, 'w', encoding='utf-8') as f:
        f.write(content_norm.replace('\n', '\r\n'))
    print("style.css updated successfully.")

# 2. Update border-radius in all HTML files
html_files = [
    "index.html",
    "about.html",
    "contact.html",
    "sos.html",
    "bloodbank.html",
    "monitoring.html",
    "cpr.html",
    "auth.html"
]

for filename in html_files:
    if os.path.exists(filename):
        print(f"Updating border-radius in {filename}...")
        with open(filename, 'r', encoding='utf-8') as f:
            content = f.read()
            
        content = content.replace('border-radius: 28px;', 'border-radius: 16px;')
        content = content.replace('border-radius: 28px', 'border-radius: 16px')
        content = content.replace('border-radius:28px', 'border-radius:16px')
        
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Successfully updated {filename}")
    else:
        print(f"File not found: {filename}")
