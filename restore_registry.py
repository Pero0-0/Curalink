import os

filepath = r"c:\Users\HP\Desktop\editing web 2\1\registry-dashboard.html"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

target = """        .setting-toggle {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 6px;
            padding: 4px 10px;
            color: var(--text-primary);
            font-size: 0.7rem;
            font-weight: 700;
                        <span class="menu-label">Overview</span>"""

replacement = """        .setting-toggle {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 6px;
            padding: 4px 10px;
            color: var(--text-primary);
            font-size: 0.7rem;
            font-weight: 700;
            cursor: pointer;
            outline: none;
            transition: all 0.3s ease;
        }

        .setting-toggle:hover {
            border-color: var(--mint);
            background: rgba(102, 242, 193, 0.05);
        }

        .setting-toggle.active {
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
                <div class="sidebar-logo" onclick="window.location.href='index.html'" style="cursor: pointer;">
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
                            <span id="active-console-mode">Registry Center</span>
                            <i class="fas fa-chevron-down" style="font-size: 0.7rem; color: var(--mint);"></i>
                        </button>
                        <div class="custom-dropdown-popover dropdown-menu-popover" id="console-mode-dropdown">
                            <div class="dropdown-list">
                                <a href="#" class="dropdown-link-item" onclick="selectConsoleMode('emergency', 'Emergency Console', event)">Emergency Console</a>
                                <a href="#" class="dropdown-link-item" onclick="selectConsoleMode('donor', 'Donor Hub', event)">Donor Hub</a>
                                <a href="#" class="dropdown-link-item" onclick="selectConsoleMode('service', 'Registry Center', event)">Registry Center</a>
                            </div>
                        </div>
                    </div>
                </div>

                <ul class="sidebar-menu">
                    <li class="sidebar-menu-item" id="menu-overview" onclick="handleSidebarClick('overview', 'dashboard.html', this)">
                        <i class="fas fa-chart-line"></i>
                        <span class="menu-label">Overview</span>"""

if target in content:
    content = content.replace(target, replacement)
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(content)
    print("SUCCESS: registry-dashboard.html restored successfully!")
else:
    # Try with raw line endings in case of CRLF issues
    target_lf = target.replace("\r\n", "\n")
    content_lf = content.replace("\r\n", "\n")
    if target_lf in content_lf:
        content_lf = content_lf.replace(target_lf, replacement)
        with open(filepath, "w", encoding="utf-8", newline="\r\n") as f:
            f.write(content_lf)
        print("SUCCESS: registry-dashboard.html restored successfully via LF!")
    else:
        print("ERROR: Target content not found in registry-dashboard.html")
