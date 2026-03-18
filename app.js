document.addEventListener('DOMContentLoaded', () => {
    // -------------------------
    // 1. Core Navigation & Dropdowns
    // -------------------------
    const navBtns = document.querySelectorAll('.nav-btn');
    const modules = document.querySelectorAll('.erp-module');
    
    function switchTabFn(targetId) {
        const targetBtn = document.querySelector(`.nav-btn[data-target="${targetId}"]`);
        
        navBtns.forEach(nav => nav.classList.remove('active'));
        if (targetBtn) targetBtn.classList.add('active');
        
        modules.forEach(mod => mod.classList.remove('active'));
        const targetMod = document.getElementById(targetId);
        if (targetMod) targetMod.classList.add('active');
        
        if (window.innerWidth <= 768) closeSidebar();
        if(targetId === 'academics') animateAttendanceRing();
    }

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTabFn(btn.getAttribute('data-target')));
    });

    window.switchTab = switchTabFn;

    // Sidebar Overlay
    const sidebar = document.getElementById('sidebar');
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileClose = document.getElementById('mobileClose');
    const overlay = document.getElementById('overlay');

    function openSidebar() { sidebar.classList.add('open'); overlay.classList.add('active'); }
    function closeSidebar() { sidebar.classList.remove('open'); overlay.classList.remove('active'); }

    if(mobileToggle) mobileToggle.addEventListener('click', openSidebar);
    if(mobileClose) mobileClose.addEventListener('click', closeSidebar);
    if(overlay) overlay.addEventListener('click', closeSidebar);

    // Dropdowns Switch Logic
    const notifBtn = document.getElementById('notificationBtn');
    const notifMenu = document.getElementById('notificationMenu');
    const profileBtn = document.getElementById('profileBtn');
    const profileMenu = document.getElementById('profileMenu');

    function closeAllDropdowns() {
        if(notifMenu) notifMenu.classList.remove('active');
        if(profileMenu) profileMenu.classList.remove('active');
    }

    if(notifBtn) {
        notifBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if(profileMenu) profileMenu.classList.remove('active');
            notifMenu.classList.toggle('active');
        });
    }

    if(profileBtn) {
        profileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if(notifMenu) notifMenu.classList.remove('active');
            profileMenu.classList.toggle('active');
        });
    }

    // Close dropdowns when clicking outside
    document.addEventListener('click', () => { closeAllDropdowns(); });
    // Prevent closing when clicking inside menu
    if(notifMenu) notifMenu.addEventListener('click', (e) => e.stopPropagation());
    if(profileMenu) profileMenu.addEventListener('click', (e) => e.stopPropagation());


    // Sub-tabs (Academics)
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            tabBtns.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            const targetContent = document.getElementById(`tab-${tabId}`);
            if (targetContent) targetContent.classList.add('active');
            
            if(tabId === 'attendance') animateAttendanceRing();
        });
    });

    // Ring Animation
    function animateAttendanceRing() {
        const ring = document.querySelector('.progress-ring-lg .progress');
        if(ring) {
            ring.style.strokeDashoffset = '283';
            setTimeout(() => { ring.style.strokeDashoffset = '38.5'; }, 100);
        }
        const fills = document.querySelectorAll('.progress-bar-sm .fill');
        fills.forEach(fill => {
            const targetWidth = fill.style.width;
            fill.style.width = '0%';
            setTimeout(() => { fill.style.width = targetWidth; }, 100);
        });
    }
    animateAttendanceRing();

    const dateEl = document.getElementById('currentDate');
    if (dateEl) {
        dateEl.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }

    // -------------------------
    // 2. Interactive Systems (Modals, Toasts)
    // -------------------------
    const modal = document.getElementById('customModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const modalAction = document.getElementById('modalAction');
    const modalClose = document.getElementById('modalClose');
    const modalCancel = document.getElementById('modalCancel');
    const modalFooter = document.getElementById('modalFooter');
    
    let currentModalAction = null;

    function showModal(title, bodyHtml, confirmText, onConfirm) {
        modalTitle.textContent = title;
        modalBody.innerHTML = bodyHtml;
        
        if(confirmText) {
            modalAction.style.display = 'inline-flex';
            modalAction.textContent = confirmText;
        } else {
            modalAction.style.display = 'none'; // Hide confirm if None
        }
        
        if (currentModalAction) modalAction.removeEventListener('click', currentModalAction);
        
        currentModalAction = () => {
            if(onConfirm) onConfirm();
            closeModal();
        };
        modalAction.addEventListener('click', currentModalAction);
        
        modal.classList.add('active');
    }

    function closeModal() { modal.classList.remove('active'); }
    if(modalClose) modalClose.addEventListener('click', closeModal);
    if(modalCancel) modalCancel.addEventListener('click', closeModal);

    const toastContainer = document.getElementById('toastContainer');
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let icon = 'fa-check-circle';
        if (type === 'error') icon = 'fa-circle-xmark';
        else if (type === 'info') icon = 'fa-info-circle';
        
        toast.innerHTML = `<i class="fa-solid ${icon}"></i> <p>${message}</p>`;
        toastContainer.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    window.showToast = showToast; // global access

    // -------------------------
    // 3. Functional Interactions
    // -------------------------

    // Notification Mock "Mark Read" Dropdown Header
    document.getElementById('markHeaderRead')?.addEventListener('click', () => {
        const unreadItems = document.querySelectorAll('.dropdown-item.unread');
        unreadItems.forEach(item => item.classList.remove('unread'));
        document.getElementById('notificationBadge').style.display = 'none';
    });

    // Logout Mock
    const handleLogout = () => {
        showModal('Logout', '<p>Are you sure you want to log out of the CIT ERP system?</p>', 'Logout', () => {
            showToast('Logged out successfully. Redirecting...', 'info');
            setTimeout(() => { location.reload(); }, 1500);
        });
    };
    document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);
    document.getElementById('profileLogoutBtn')?.addEventListener('click', (e) => {
        closeAllDropdowns();
        handleLogout();
    });

    document.getElementById('markAllRead')?.addEventListener('click', (e) => {
        const anc = document.querySelectorAll('.announcement-item.unread');
        anc.forEach(el => el.classList.remove('unread'));
        e.target.style.display = 'none';
        showToast('All announcements marked as read.', 'success');
        document.getElementById('notificationBadge').style.display = 'none';
    });

    // Dashboard Pay Now Redirect
    document.getElementById('payNowBanner')?.addEventListener('click', () => {
        window.switchTab('finance');
        // Close sidebar conditionally
        if (window.innerWidth <= 768) {
            document.getElementById('sidebar').classList.remove('open');
            document.getElementById('overlay').classList.remove('active');
        }
    });

    // Finance Tab Pay Now Processing
    document.getElementById('payNowFinance')?.addEventListener('click', () => {
        showModal('Confirm Payment', 
            `<p>You are about to pay <strong>₹45,000</strong> for the Even Semester Tuition Fee.</p>
             <p class="text-sm text-secondary mt-2">Transaction processing via institutional gateway.</p>`, 
            'Pay ₹45,000', 
            () => {
                showToast('Payment processing...', 'info');
                setTimeout(() => {
                    showToast('Payment Successful! Receipt generated.', 'success');
                    
                    const warningBanner = document.getElementById('warningBanner');
                    if(warningBanner) warningBanner.style.display = 'none';
                    
                    const feeText = document.getElementById('dueAmountText');
                    if(feeText) feeText.textContent = '₹0';
                    const feeLabel = document.getElementById('feeTypeLabel');
                    if(feeLabel) feeLabel.textContent = 'No Pending Dues';
                    const actionsBox = document.getElementById('dueActionsBox');
                    if(actionsBox) actionsBox.innerHTML = '<span class="badge badge-success px-4 py-2 mt-2"><i class="fa-solid fa-check-circle"></i> Fully Paid</span>';
                    
                    const tbody = document.getElementById('transactionTableBody');
                    if(tbody) {
                        const newRow = document.createElement('tr');
                        const today = new Date().toLocaleDateString('en-US', {month:'short', day:'2-digit', year:'numeric'});
                        newRow.innerHTML = `
                            <td>${today}</td>
                            <td>TXN-1002934</td>
                            <td>Even Semester Tuition Fee</td>
                            <td>₹45,000</td>
                            <td><span class="badge badge-success">Successful</span></td>
                        `;
                        tbody.insertBefore(newRow, tbody.firstChild);
                        newRow.style.background = '#d1fae5';
                        setTimeout(() => { newRow.style.background = 'transparent'; }, 2000);
                    }
                }, 1500);
            });
    });

    document.querySelectorAll('.download-sim').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.add('loading');
            setTimeout(() => {
                this.classList.remove('loading');
                showToast('Document generated specifically for you (PDF).', 'success');
            }, 1200);
        });
    });

    // Results Dropdown Selection
    const semesterSelect = document.getElementById('semesterSelect');
    if (semesterSelect) {
        semesterSelect.addEventListener('change', (e) => {
            const val = e.target.value;
            const sgpaEl = document.getElementById('sgpaValue');
            const statEl = document.getElementById('sgpaStatus');
            const rankEl = document.getElementById('rankValue');
            
            const mockData = {
                '4': { sgpa: '8.92', status: 'PASS', rank: '12 / 120 (Top 10%)', color: 'var(--success)' },
                '3': { sgpa: '8.45', status: 'PASS', rank: '24 / 120 (Top 20%)', color: 'var(--success)' },
                '2': { sgpa: '7.82', status: 'PASS', rank: '42 / 120 (Top 40%)', color: 'var(--success)' },
            };

            const data = mockData[val];
            sgpaEl.style.opacity = 0;
            
            setTimeout(() => {
                sgpaEl.textContent = data.sgpa;
                statEl.textContent = data.status;
                statEl.style.color = data.color;
                rankEl.textContent = data.rank;
                sgpaEl.style.opacity = 1;
            }, 300);
        });
    }

    // Enhanced Mock Marksheet
    document.getElementById('viewMarksheetBtn')?.addEventListener('click', () => {
        const sem = document.getElementById('semesterSelect').value;
        const htmlBody = `
            <div style="background: white; border:1px solid #e2e8f0; border-radius: 8px; padding: 16px;">
                <div style="text-align:center; border-bottom: 2px solid #1e3a8a; padding-bottom: 12px; margin-bottom: 16px;">
                    <h3 style="color:#1e3a8a; font-weight:800; font-size:18px;">Coimbatore Institute of Technology</h3>
                    <p style="font-size:12px; color:#475569;">Autonomous Institution | B.E Computer Science & Engg.</p>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom: 16px;">
                    <div><strong>Reg No:</strong> 717621xxx</div>
                    <div><strong>Semester:</strong> ${sem}</div>
                </div>
                <table style="width:100%; font-size:12px; text-align:left; border-collapse: collapse;">
                    <tr style="background:#f8fafc; border-bottom:1px solid #e2e8f0;">
                        <th style="padding:8px;">Subject Code</th>
                        <th>Credits</th>
                        <th>Grade</th>
                        <th>Result</th>
                    </tr>
                    <tr style="border-bottom:1px solid #f1f5f9;">
                        <td style="padding:8px;">19CS${sem}01 - Core Math</td><td>4</td><td>O</td><td style="color:#10b981">PASS</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f1f5f9;">
                        <td style="padding:8px;">19CS${sem}02 - Theory Computing</td><td>3</td><td>A+</td><td style="color:#10b981">PASS</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f1f5f9;">
                        <td style="padding:8px;">19CS${sem}03 - Systems Lab</td><td>2</td><td>O</td><td style="color:#10b981">PASS</td>
                    </tr>
                    <tr>
                        <td style="padding:8px;">19CS${sem}04 - Algorithms</td><td>4</td><td>A</td><td style="color:#10b981">PASS</td>
                    </tr>
                </table>
                <p style="text-align:right; font-weight:700; font-size:14px; margin-top:16px;">SGPA: ${document.getElementById('sgpaValue').textContent}</p>
            </div>
        `;
        // Pass null for confirmText so we only see a 'Close' button
        showModal(`Semester ${sem} Result Marksheet`, htmlBody, null, null);
    });

    // Library - Renew Books
    document.querySelectorAll('.lib-renew').forEach(btn => {
        btn.addEventListener('click', function() {
            const title = this.closest('tr').querySelector('.font-bold').textContent;
            showModal('Confirm Renewal', `<p>Do you want to renew the book <strong>"${title}"</strong> for another 14 days?</p>`, 'Renew', () => {
                showToast(`"${title}" renewed successfully!`, 'success');
                const dateElem = this.closest('tr').querySelector('td:nth-child(2) span');
                dateElem.textContent = 'Renewed';
                dateElem.classList.remove('text-danger', 'text-secondary');
                dateElem.classList.add('text-green');
                this.disabled = true;
                this.textContent = 'Renewed';
            });
        });
    });

    // Library - Borrow/Reserve Book
    document.querySelectorAll('.lib-borrow').forEach(btn => {
        btn.addEventListener('click', function() {
            const title = this.closest('.book-item').querySelector('.font-bold').textContent;
            showModal('Reserve Book', `<p>Confirm reservation for <strong>"${title}"</strong>?</p>`, 'Reserve', () => {
                showToast(`Reserved "${title}". Pick it up within 24 hours.`, 'success');
                this.disabled = true;
                this.textContent = 'Reserved';
                this.classList.remove('btn-primary');
                this.classList.add('btn-outline');
            });
        });
    });

    // Library Live Search
    const librarySearch = document.getElementById('librarySearch');
    if (librarySearch) {
        librarySearch.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const items = document.querySelectorAll('#libraryResultsContainer .book-item');
            const emptyMsg = document.getElementById('noBooksMsg');
            let hasVisible = false;

            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(term)) {
                    item.style.display = 'flex';
                    hasVisible = true;
                } else {
                    item.style.display = 'none';
                }
            });

            if(!hasVisible && term.trim() !== '') {
                emptyMsg.style.display = 'block';
            } else {
                emptyMsg.style.display = 'none';
            }
        });
    }

});
