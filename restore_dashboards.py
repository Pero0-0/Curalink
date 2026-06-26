import os

workspace_dir = r"c:\Users\HP\Desktop\editing web 2\1"
os.chdir(workspace_dir)

# Read the intact dashboard-sos.html content
sos_path = "dashboard-sos.html"
with open(sos_path, "r", encoding="utf-8") as f:
    sos_content = f.read()

# Make sure it redirects to index.html instead of auth.html
sos_content_fixed = sos_content.replace("window.location.href = 'auth.html';", "window.location.href = 'index.html';")

# Rebuild the corrupted console dashboards from the intact template
for file_name in ["dashboard-logs.html", "dashboard-vitals.html"]:
    with open(file_name, "w", encoding="utf-8", newline="\r\n") as f:
        f.write(sos_content_fixed)
    print(f"Restored and updated logout redirect for {file_name}")

print("All corrupted dashboards restored and synchronized successfully!")
