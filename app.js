/* ==========================================================================
   GLOBAL VINEYARD ARCHITECTURE SCRIPT APPLICATION ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MOUSE TRACKING GLOW ENGINE HANDLER
    const glow = document.querySelector('.mouse-glow-follower');
    if (glow) {
        window.addEventListener('mousemove', (e) => {
            glow.style.setProperty('--mouse-x', `${e.clientX}px`);
            glow.style.setProperty('--mouse-y', `${e.clientY}px`);
        });
    }

    // 2. THEME ENGINE SWITCH AND CACHE PERSISTENCE
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const iconSpan = themeToggle.querySelector('.mode-icon');
        
        if (localStorage.getItem('theme') === 'light') {
            document.body.classList.add('light-mode');
            if (iconSpan) iconSpan.textContent = '🌙';
        }

        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLight = document.body.classList.contains('light-mode');
            if (iconSpan) iconSpan.textContent = isLight ? '🌙' : '☀️';
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });

        // 10-Second Smart Inactivity Visibility Tracker
        let inactivityTimeout;
        function showToggleButton() {
            themeToggle.classList.remove('toggle-hidden');
            clearTimeout(inactivityTimeout);
            inactivityTimeout = setTimeout(() => {
                themeToggle.classList.add('toggle-hidden');
            }, 10000);
        }
        window.addEventListener('mousemove', showToggleButton);
        window.addEventListener('scroll', showToggleButton);
        window.addEventListener('click', showToggleButton);
        showToggleButton();
    }

    // 3. RESPONSIVE HEADER RETRACTION CONTROLLER
    const header = document.querySelector('.main-header');
    if (header) {
        let lastScrollY = window.scrollY;
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY < 50) {
                header.classList.remove('header-hidden');
                return;
            }
            if (currentScrollY > lastScrollY) {
                header.classList.add('header-hidden');
            } else {
                header.classList.remove('header-hidden');
            }
            lastScrollY = currentScrollY;
        });
    }

    // 4. MOBILE DRAWER NAVIGATION INTERACTIVE SELECTOR
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('is-active');
            navMenu.classList.toggle('mobile-open');
        });
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('is-active');
                navMenu.classList.remove('mobile-open');
            });
        });
    }

    // 5. DATA STATE ARCHITECTURE: PORTFOLIO ENGINE MAPPED WITH STORAGE
    const initialProjects = {
        "project-1": {
            title: "Video & Film Production",
            subtitle: "Cinematic Brand Identity",
            thumb: "images/video-production.jpg",
            desc: "Complete post-production pipelines tracking premium audio-visual assets across worldwide media monitors.",
            images: ["images/video-production.jpg", "images/studio room.jpg"]
        },
        "project-2": {
            title: "High-Fidelity Audio Casting",
            subtitle: "Sound Architecture",
            thumb: "images/audio-cast.jpg",
            desc: "Acoustic spatial balancing matrices designed for broadcast systems and premium high-retention audio layers.",
            images: ["images/audio-cast.jpg", "images/studio room.jpg"]
        },
        "project-3": {
            title: "Premium Print & Editorial",
            subtitle: "Physical Curation / Design",
            thumb: "images/print-media.jpg",
            desc: "High-end text layouts, physical print design frameworks, and heavy luxury materials optimized for publishing.",
            images: ["images/print-media.jpg"]
        },
        "project-4": {
            title: "Digital Media Frameworks",
            subtitle: "Interactive Storytelling",
            thumb: "images/digital-media.jpg",
            desc: "Modern scalable reactive layout nodes crafted to maximize consumer interaction rates globally.",
            images: ["images/digital-media.jpg"]
        }
    };

    // Safe retrieval framework initialization
    if (!localStorage.getItem('vineyard_portfolio')) {
        localStorage.setItem('vineyard_portfolio', JSON.stringify(initialProjects));
    }

    function getPortfolioData() {
        return JSON.parse(localStorage.getItem('vineyard_portfolio'));
    }

    function savePortfolioData(data) {
        localStorage.setItem('vineyard_portfolio', JSON.stringify(data));
        renderPortfolioGrid();
        populateAdminSelect();
    }

    // 6. PORTFOLIO GRID RENDER ENGINE
    const gridContainer = document.getElementById('portfolioGridContainer');
    
    function renderPortfolioGrid() {
        if (!gridContainer) return;
        gridContainer.innerHTML = '';
        const data = getPortfolioData();
        
        Object.keys(data).forEach(id => {
            const item = data[id];
            const card = document.createElement('div');
            card.className = 'work-card';
            card.setAttribute('data-project-id', id);
            
            card.innerHTML = `
                <div class="asset-display-window" style="background-image: url('${item.thumb || 'images/digital-media.jpg'}');"></div>
                <div class="card-meta">
                    <h4>${item.title}</h4>
                    <p>${item.subtitle}</p>
                </div>
            `;
            
            // Connect modal event trigger directly during compilation
            card.addEventListener('click', () => openLightbox(id));
            gridContainer.appendChild(card);
        });
    }

    // 7. 75% VIEWPORT LIGHTBOX CAROUSEL MODAL ENGINE
    let currentProjectImages = [];
    let currentImageIndex = 0;
    
    const modal = document.getElementById('portfolioModal');
    const modalImg = document.getElementById('modalActiveImage');
    const modalTitle = document.getElementById('modalProjectTitle');
    const modalDesc = document.getElementById('modalProjectDesc');
    
    function openLightbox(id) {
        if (!modal) return;
        const data = getPortfolioData()[id];
        if (!data) return;
        
        currentProjectImages = (data.images && data.images.length > 0) ? data.images : [data.thumb];
        currentImageIndex = 0;
        
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;
        modalImg.src = currentProjectImages[currentImageIndex];
        
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Lightbox Control Elements Connectors
    const nextBtn = document.getElementById('modalNextBtn');
    const prevBtn = document.getElementById('modalPrevBtn');
    const closeBtn = document.getElementById('modalCloseBtn');

    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if(currentProjectImages.length <= 1) return;
            currentImageIndex = (currentImageIndex + 1) % currentProjectImages.length;
            modalImg.src = currentProjectImages[currentImageIndex];
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if(currentProjectImages.length <= 1) return;
            currentImageIndex = (currentImageIndex - 1 + currentProjectImages.length) % currentProjectImages.length;
            modalImg.src = currentProjectImages[currentImageIndex];
        });
    }

    const closeLightbox = () => {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeLightbox(); });

    // 8. ADMINISTRATIVE SECRET ENTRY POINT AND SELECTION POPULATION
    const adminPane = document.getElementById('adminPane');
    const actionSelect = document.getElementById('adminActionSelect');
    const targetSelect = document.getElementById('adminTargetProject');
    const adminTitleInput = document.getElementById('adminTitle');
    const adminSubtitleInput = document.getElementById('adminSubtitle');
    const adminThumbInput = document.getElementById('adminThumb');
    const adminImagesInput = document.getElementById('adminImages');
    const adminDescInput = document.getElementById('adminDesc');
    const saveBtn = document.getElementById('adminSaveBtn');
    const delBtn = document.getElementById('adminDelBtn');
    const closeAdminBtn = document.getElementById('adminCloseBtn');

    // Secure Event Trigger Sequence: Ctrl + Shift + A launches access prompt
    window.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
            e.preventDefault();
            const pass = prompt("Enter Administrator Access Key Code:");
            if (pass === "admin123") {
                if (adminPane) adminPane.style.display = 'flex';
                populateAdminSelect();
            } else {
                alert("Unauthorized Access Context Refused.");
            }
        }
    });

    function populateAdminSelect() {
        if (!targetSelect) return;
        targetSelect.innerHTML = '';
        const data = getPortfolioData();
        Object.keys(data).forEach(id => {
            const opt = document.createElement('option');
            opt.value = id;
            opt.textContent = data[id].title;
            targetSelect.appendChild(opt);
        });
        fillAdminFields();
    }

    function fillAdminFields() {
        if (actionSelect && actionSelect.value === 'edit' && targetSelect && targetSelect.value) {
            const data = getPortfolioData()[targetSelect.value];
            if (data) {
                adminTitleInput.value = data.title || '';
                adminSubtitleInput.value = data.subtitle || '';
                adminThumbInput.value = data.thumb || '';
                adminImagesInput.value = data.images ? data.images.join(', ') : '';
                adminDescInput.value = data.desc || '';
            }
        } else {
            // Clear baseline values for clean execution fields
            if(adminTitleInput) adminTitleInput.value = '';
            if(adminSubtitleInput) adminSubtitleInput.value = '';
            if(adminThumbInput) adminThumbInput.value = '';
            if(adminImagesInput) adminImagesInput.value = '';
            if(adminDescInput) adminDescInput.value = '';
        }
    }

    if (actionSelect) {
        actionSelect.addEventListener('change', () => {
            if (actionSelect.value === 'edit') {
                if(targetSelect) targetSelect.style.display = 'block';
                if(delBtn) delBtn.style.display = 'block';
            } else {
                if(targetSelect) targetSelect.style.display = 'none';
                if(delBtn) delBtn.style.display = 'none';
            }
            fillAdminFields();
        });
    }

    if (targetSelect) targetSelect.addEventListener('change', fillAdminFields);
    if (closeAdminBtn) closeAdminBtn.addEventListener('click', () => adminPane.style.display = 'none');

    // Administrative Record Operations Core Logic
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            const data = getPortfolioData();
            const imagesArr = adminImagesInput.value.split(',').map(s => s.trim()).filter(s => s.length > 0);
            
            const payload = {
                title: adminTitleInput.value || "Untitled Project",
                subtitle: adminSubtitleInput.value || "Media Creative",
                thumb: adminThumbInput.value || "images/digital-media.jpg",
                desc: adminDescInput.value || "No layout description parameters declared.",
                images: imagesArr
            };

            if (actionSelect.value === 'add') {
                const newId = `project-${Date.now()}`;
                data[newId] = payload;
            } else if (actionSelect.value === 'edit' && targetSelect.value) {
                data[targetSelect.value] = payload;
            }

            savePortfolioData(data);
            alert("Administrative state metrics compiled successfully.");
            if(adminPane) adminPane.style.display = 'none';
        });
    }

    if (delBtn) {
        delBtn.addEventListener('click', () => {
            if (!targetSelect.value) return;
            if (confirm("Are you sure you want to purge this record permanently?")) {
                const data = getPortfolioData();
                delete data[targetSelect.value];
                savePortfolioData(data);
                alert("Project database item purged.");
                if(adminPane) adminPane.style.display = 'none';
            }
        });
    }

    // INITIAL TRIGGER INVOCATION SPRINT RUN
    renderPortfolioGrid();
});