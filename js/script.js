document.addEventListener('DOMContentLoaded', () => {
    // Mobile Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isActive = hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Toggle Overlay
            let overlay = document.getElementById('overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.id = 'overlay';
                overlay.className = 'overlay';
                document.body.appendChild(overlay);
            }
            overlay.classList.toggle('active');
            
            hamburger.setAttribute('aria-expanded', isActive);
        });
    }

    // Close menu when clicking overlay
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('overlay')) {
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('nav-menu');
            const overlay = document.getElementById('overlay');
            
            if (hamburger) hamburger.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
        }
    });

    // Mobile Dropdown Toggle
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        
        if (toggle) {
            toggle.addEventListener('click', (e) => {
                // Only prevent default if it's acting as a toggle in mobile view
                if (window.innerWidth <= 1100) {
                    e.preventDefault();
                    const isActive = dropdown.classList.toggle('active');
                    toggle.setAttribute('aria-expanded', isActive);
                }
            });
        }
    });

    // Close menu when clicking outside (mobile)
    document.addEventListener('click', (e) => {
            if (window.innerWidth <= 1100) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Bento item stagger entry (simple)
    const bentoItems = document.querySelectorAll('.bento-item');
    bentoItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        setTimeout(() => {
            item.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // --- Smart Staff Menu (Show only categories with people) ---
    function generateStaffMenu() {
        const categories = [
            { id: 'executives', name: 'คณะผู้บริหารเทศบาล' },
            { id: 'council', name: 'สมาชิกสภาเทศบาล' },
            { id: 'heads', name: 'หัวหน้าส่วนราชการ' },
            { id: 'office-palad', name: 'สำนักปลัดเทศบาล' },
            { id: 'finance', name: 'กองคลัง' },
            { id: 'engineering', name: 'กองช่าง' },
            { id: 'education', name: 'กองการศึกษา' },
            { id: 'health', name: 'กองสาธารณสุขและสิ่งแวดล้อม' },
            { id: 'audit', name: 'หน่วยตรวจสอบภายใน' },
            { id: 'pawn', name: 'สถานธนานุบาล' }
        ];

        const staffData = JSON.parse(localStorage.getItem('detudom_staff') || '[]');
        
        // Count people per category
        const catCounts = staffData.reduce((acc, staff) => {
            acc[staff.category] = (acc[staff.category] || 0) + 1;
            return acc;
        }, {});

        // Filter only categories that have people
        const activeCats = categories.filter(cat => catCounts[cat.id] > 0);

        // Find the Staff Dropdown in navbar
        const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
        dropdownToggles.forEach(toggle => {
            const isStaffMenu = toggle.innerText.trim().includes('ทำเนียบบุคลากร') || 
                               toggle.getAttribute('id') === 'staff-dropdown';
                               
            if (isStaffMenu) {
                const menu = toggle.nextElementSibling || toggle.parentElement.querySelector('.dropdown-menu');
                if (menu && menu.classList.contains('dropdown-menu')) {
                    if (activeCats.length > 0) {
                        const menuHtml = activeCats.map(cat => `
                            <li role="none"><a href="staff-view.html?cat=${cat.id}" role="menuitem">${cat.name}</a></li>
                        `).join('');
                        menu.innerHTML = menuHtml;
                    } else {
                        menu.innerHTML = '<li role="none"><a href="#" role="menuitem" style="opacity:0.5;">ไม่มีข้อมูล</a></li>';
                    }
                }
            }
        });
    }

    generateStaffMenu();
});
