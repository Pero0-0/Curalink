import os

def fix_donor_dashboard():
    f_path = r'c:\Users\HP\Desktop\editing web 2\1\donor-dashboard.html'
    
    with open(f_path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    print(f"File loaded, length: {len(content)}")
    
    # Let's search for the broken block
    target = """.setting-toggle.active {
            background: var(--mint);
            color: #0b0f14;
            border-color: var(--mint);"""
            
    # We will normalize newlines for searching
    content_norm = content.replace('\r\n', '\n')
    target_norm = target.replace('\r\n', '\n')
    
    # We also need to find the <div class="dropdown-list"> line
    # Let's do a find of target_norm
    idx = content_norm.find(target_norm)
    if idx == -1:
        print("Error: Target block not found in file!")
        # Let's search for setting-toggle.active
        idx2 = content_norm.find('.setting-toggle.active')
        if idx2 != -1:
            print("Found .setting-toggle.active, context:")
            print(repr(content_norm[idx2:idx2+200]))
        return
        
    print(f"Found target at index {idx}")
    
    # Let's find the position of the next '<div class="dropdown-list">'
    div_str = '<div class="dropdown-list">'
    div_idx = content_norm.find(div_str, idx)
    if div_idx == -1:
        print("Error: dropdown-list div not found!")
        return
        
    print(f"Found dropdown-list div at index {div_idx}")
    
    # Replace from target up to div_idx
    replacement = """.setting-toggle.active {
            background: var(--mint);
            color: #0b0f14;
            border-color: var(--mint);
            box-shadow: 0 0 8px rgba(102, 242, 193, 0.3);
        }
    </style>
</head>
<body>
    <!-- Screen flash border overlay for warning triggers -->
    <div id="sos-screen-flash"></div>

    <div class="dashboard-wrapper">
        <!-- Sidebar Menu -->
        <aside class="sidebar">
            <div>
                <div class="sidebar-logo" onclick="window.location.href='dashboard.html'" style="cursor: pointer;">
                    <i class="fas fa-heart-pulse"></i>
                    <div class="sidebar-logo-text">
                        <h2>CureLink <span>V3</span></h2>
                        <span class="sub-logo">Split-View Emergency Console</span>
                    </div>
                </div>

                <div class="console-mode-container">
                    <span class="console-mode-label">Console Mode</span>
                    <div class="custom-console-dropdown">
                        <button class="console-dropdown-trigger" onclick="toggleDropdown('console-mode-dropdown', event)">
                            <span id="active-console-mode">Donor Hub</span>
                            <i class="fas fa-chevron-down" style="font-size: 0.7rem; color: var(--mint);"></i>
                        </button>
                        <div class="custom-dropdown-popover dropdown-menu-popover" id="console-mode-dropdown">
                            """
                            
    # We will build the new content
    new_content_norm = content_norm[:idx] + replacement + content_norm[div_idx:]
    
    # Write it back using original newlines (we can convert LF back to CRLF if needed,
    # or just write LF since modern browsers and editors support both, but to be safe let's preserve CRLF)
    # Let's see: if the original had CRLF, we can convert new_content_norm back to CRLF
    if '\r\n' in content:
        new_content = new_content_norm.replace('\n', '\r\n')
    else:
        new_content = new_content_norm
        
    with open(f_path, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print(" donor-dashboard.html has been successfully fixed and synced!")

if __name__ == '__main__':
    fix_donor_dashboard()
