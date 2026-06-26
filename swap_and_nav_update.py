import os

# Change working directory to target workspace
os.chdir(r"c:\Users\HP\Desktop\editing web 2\1")

# 1. Swap index.html and about.html
index_path = "index.html"
about_path = "about.html"

if os.path.exists(index_path) and os.path.exists(about_path):
    print("Swapping index.html and about.html...")
    with open(index_path, 'r', encoding='utf-8') as f:
        index_content = f.read()
    with open(about_path, 'r', encoding='utf-8') as f:
        about_content = f.read()
        
    # Swapped write
    with open(index_path, 'w', encoding='utf-8') as f:
        f.write(about_content)
    with open(about_path, 'w', encoding='utf-8') as f:
        f.write(index_content)
    print("Swap complete.")
else:
    print("Error: index.html or about.html missing!")

# 2. Update navbar and footer links in landing files
landing_files = [
    "index.html",
    "about.html",
    "contact.html",
    "sos.html",
    "bloodbank.html",
    "monitoring.html",
    "cpr.html",
    "auth.html"
]

for filename in landing_files:
    if os.path.exists(filename):
        print(f"Updating links in {filename}...")
        with open(filename, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Replace Home links in navbar (both active and inactive)
        # Note: We want to match various formatting (with/without spaces, single/double quotes)
        content = content.replace('href="index.html" class="active">Home</a>', 'href="dashboard.html">Home</a>')
        content = content.replace("href='index.html' class='active'>Home</a>", "href='dashboard.html'>Home</a>")
        content = content.replace('href="index.html">Home</a>', 'href="dashboard.html">Home</a>')
        content = content.replace("href='index.html'>Home</a>", "href='dashboard.html'>Home</a>")
        
        # Replace About links in navbar (both active and inactive)
        content = content.replace('href="about.html" class="active">About</a>', 'href="index.html" class="active">About</a>')
        content = content.replace("href='about.html' class='active'>About</a>", "href='index.html' class='active'>About</a>")
        content = content.replace('href="about.html">About</a>', 'href="index.html">About</a>')
        content = content.replace("href='about.html'>About</a>", "href='index.html'>About</a>")
        
        # Replace About Us in footer
        content = content.replace('href="about.html">About Us</a>', 'href="index.html">About Us</a>')
        content = content.replace("href='about.html'>About Us</a>", "href='index.html'>About Us</a>")
        
        # Also clean up any specific classes in swapped files if necessary
        # E.g. in index.html (which is now About page), we want About to be active and Home to not be active.
        # E.g. in about.html (which is now old Index page), we want nothing to be active, or About to be active?
        # Let's keep it simple: the replacements above handle class swapping correctly.
        
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Successfully updated {filename}")
    else:
        print(f"File not found: {filename}")
