# CIT ERP - Coimbatore Institute of Technology 🎓

A fully functional, responsive, and modern frontend web application prototype for the **Coimbatore Institute of Technology (CIT) ERP System**. This project attempts to solve core friction points in regular college administration dashboards by centralizing critical student data (attendance, grades, dues, hostel details) into a hyper-accessible, mobile-first design system.

## 🌟 Key Features

The prototype simulates a comprehensive suite of academic workflows entirely native to the browser without a backend required:

- **Intelligent Dashboard**: At-a-glance visualization of overall attendance rings, current CGPA tracking, active campus announcements, and a live timeline tracking the "Live Now" class of the day.
- **Academics & Timetables**: Complete color-coded dynamic timetable layouts and subject-wise attendance breakdowns.
- **Examinations & Marksheets**: Includes mock SGPA fetching using interactive dropdowns, alongside native HTML Marksheet Generation simulating official college grade sheets securely wrapped in a Custom Modal dialog.
- **Fees & Finance System**: Complete with simulated payment gateways that dynamically drop active alert banners, updates live payment histories, and reduces ledger dues back to ₹0 using Custom Toast notifications.
- **Central Library live Search**: Dynamically indexing book inventories with instant keystroke parsing, featuring live "Renew Book" and "Reserve" functionalities.
- **Placement Cell**: Tracking ongoing placement drives, managing offers, and simulating application submission states natively.
- **Hostel & Transport Automation**: Dual-pane dashboard showing precise bed allocations, roommate details, realtime driver numbers, and automated warnings for soon-to-expire bus passes. 

## 🛠️ Technology Stack

No external frameworks were used to keep the prototype extremely lightweight and fast.

- **HTML5**: Semantic UI structuring layout and Custom Modal/Dropdown states.
- **CSS3 (Vanilla)**: Glassmorphism, dynamic variables (CIT Navy & Gold branding), keyframe micro-animations, Grid/Flexbox alignments, entirely responsive breakpoints mapping gracefully from desktop down to mobile-overlay views.
- **JavaScript (Vanilla JS / DOM)**: Handling complex global state switching, dynamic ring animations, search filtering arrays, custom modal injections, toast timers, and dynamic DOM manipulation during mock API endpoints.
- **FontAwesome**: Scalable Vector Icons.
- **Google Fonts**: Formatted securely using the modern `Plus Jakarta Sans`.

## 🚀 How to Run

Because this is a static frontend prototype, no local servers or Node environments are required to run it!

1. Download or clone the repository to your local machine.
2. Open the directory containing the project.
3. Simply double-click on `index.html` to run the active prototype in your default web browser.

## 📂 File Structure

- `index.html` — The structural backbone and mock data rendering for all modules.
- `styles.css` — Global stylesheets, responsive grids, and animation utilities defining the CIT design system.
- `app.js` — All interactive DOM manipulation, including tab switching, modal/toast logic, and dynamic payment simulators.

## 🤝 Project Intent

This application was designed to radically overhaul the User Experience of collegiate ERP systems by prioritizing:
1. Speed & Clarity.
2. Glanceable Information Hierarchy.
3. Beautiful, interactive interfaces replacing traditional passive database websites.
