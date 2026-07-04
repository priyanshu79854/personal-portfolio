/* ==========================================================================
   Priyanshu Yadav Portfolio Client Application Engine (Modern Vanilla JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  console.log('⚡ Portfolio app loaded. Fetching dynamic data from REST APIs...');
  
  // App state variables
  let allSkills = [];
  let allProjects = [];

  // DOM Elements
  const header = document.getElementById('main-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileCloseBtn = document.getElementById('mobile-close-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileOverlay = document.getElementById('mobile-overlay');
  
  // Init APIs and Handlers
  initNavScroll();
  initMobileMenu();
  fetchProfile();
  fetchSkills();
  fetchProjects();
  initContactForm();

  /* ==========================================================================
     1. Navigation and Header Scrolling States
     ========================================================================== */
  function initNavScroll() {
    // Scroll event listener for changing navbar opacity/height
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      highlightActiveNavLink();
    });

    // Simple scroll spy to highlight active menu item
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightActiveNavLink() {
      let currentSectionId = '';
      const scrollPosition = window.scrollY + 120;

      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          currentSectionId = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  }

  /* ==========================================================================
     2. Mobile Side Drawer Navigation
     ========================================================================== */
  function initMobileMenu() {
    function toggleMenu() {
      const isOpen = mobileMenu.classList.contains('translate-x-0');
      if (isOpen) {
        mobileMenu.classList.remove('translate-x-0');
        mobileMenu.classList.add('translate-x-full');
        mobileOverlay.classList.add('hidden');
        mobileOverlay.classList.remove('opacity-100');
      } else {
        mobileMenu.classList.remove('translate-x-full');
        mobileMenu.classList.add('translate-x-0');
        mobileOverlay.classList.remove('hidden');
        setTimeout(() => mobileOverlay.classList.add('opacity-100'), 10);
      }
    }

    mobileMenuBtn.addEventListener('click', toggleMenu);
    mobileCloseBtn.addEventListener('click', toggleMenu);
    mobileOverlay.addEventListener('click', toggleMenu);

    // Close mobile menu when a navigation item is clicked
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileMenu.classList.contains('translate-x-0')) {
          toggleMenu();
        }
      });
    });
  }

  /* ==========================================================================
     3. Fetch Profile (Details, Experience, Education)
     ========================================================================== */
  async function fetchProfile() {
    try {
      const response = await fetch('/api/profile');
      const json = await response.json();
      
      if (json.success && json.data) {
        renderProfile(json.data);
      } else {
        throw new Error('Invalid profile response structure');
      }
    } catch (error) {
      console.error('⚠️ Could not load dynamic profile. Rendering client-side failsafes:', error);
    }
  }

  function renderProfile(profile) {
    // Text bindings
    document.getElementById('hero-name').textContent = profile.name;
    document.getElementById('hero-title').textContent = profile.title;
    document.getElementById('hero-subtitle').textContent = profile.subtitle;
    
    // Stats bindings
    document.getElementById('stat-experience').textContent = `${profile.experienceYears}+`;
    document.getElementById('stat-projects').textContent = `${profile.completedProjects}+`;
    document.getElementById('stat-clients').textContent = `${profile.happyClients}+`;
    
    // Avatar image binding
    const avatarImg = document.getElementById('avatar-img');
    if (avatarImg && profile.avatarUrl) {
      avatarImg.src = profile.avatarUrl;
      avatarImg.alt = `${profile.name} Profile Pic`;
    }

    // About details bindings
    document.getElementById('about-bio-placeholder').textContent = profile.bio;
    document.getElementById('profile-location').textContent = profile.location;
    
    const emailLink = document.getElementById('profile-email');
    emailLink.textContent = profile.email;
    emailLink.href = `mailto:${profile.email}`;
    
    document.getElementById('profile-phone').textContent = profile.phone;

    // Contact Panel Bindings
    const contactEmail = document.getElementById('contact-email');
    if (contactEmail) {
      contactEmail.textContent = profile.email;
      contactEmail.href = `mailto:${profile.email}`;
    }
    const contactPhone = document.getElementById('contact-phone');
    if (contactPhone) contactPhone.textContent = profile.phone;
    const contactLocation = document.getElementById('contact-location');
    if (contactLocation) contactLocation.textContent = profile.location;

    // Render Experience Timeline
    if (profile.experience && profile.experience.length > 0) {
      const expContainer = document.getElementById('experience-timeline');
      expContainer.innerHTML = ''; // Clear loaders

      profile.experience.forEach(exp => {
        const item = document.createElement('div');
        item.className = 'timeline-item pl-6 relative pb-6 animate-slideUp';
        item.innerHTML = `
          <div class="timeline-dot"></div>
          <span class="font-mono text-xs text-indigo-400 font-semibold tracking-wider block mb-1">${exp.period}</span>
          <h4 class="font-display font-bold text-lg text-white mb-1">${exp.role}</h4>
          <p class="text-xs text-slate-400 font-medium mb-3">${exp.company}</p>
          <p class="text-sm text-slate-300 leading-relaxed mb-4">${exp.description}</p>
          <div class="flex flex-wrap gap-2">
            ${exp.technologies.map(tech => `<span class="tag-badge">${tech}</span>`).join('')}
          </div>
        `;
        expContainer.appendChild(item);
      });
    }

    // Render Education Timeline
    if (profile.education && profile.education.length > 0) {
      const eduContainer = document.getElementById('education-timeline');
      eduContainer.innerHTML = ''; // Clear loaders

      profile.education.forEach(edu => {
        const item = document.createElement('div');
        item.className = 'timeline-item pl-6 relative pb-6 animate-slideUp';
        item.innerHTML = `
          <div class="timeline-dot" style="background-color: var(--color-pink-500)"></div>
          <span class="font-mono text-xs text-pink-400 font-semibold tracking-wider block mb-1">${edu.period}</span>
          <h4 class="font-display font-bold text-base text-white mb-1">${edu.degree}</h4>
          <p class="text-xs text-slate-400 font-medium mb-3">${edu.school}</p>
          <p class="text-xs text-slate-300 leading-relaxed">${edu.description}</p>
        `;
        eduContainer.appendChild(item);
      });
    }

    // Bind Social Media Handles
    if (profile.socialLinks) {
      const links = profile.socialLinks;
      if (links.github) document.getElementById('social-github').href = links.github;
      if (links.linkedin) document.getElementById('social-linkedin').href = links.linkedin;
      if (links.twitter) document.getElementById('social-twitter').href = links.twitter;
      if (links.medium) document.getElementById('social-medium').href = links.medium;
    }
    
    // Trigger Lucide updates
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /* ==========================================================================
     4. Fetch & Filter Skills
     ========================================================================= */
  async function fetchSkills() {
    try {
      const response = await fetch('/api/skills');
      const json = await response.json();
      
      if (json.success && json.data) {
        allSkills = json.data;
        document.getElementById('skills-count-placeholder').textContent = 
          `Showcasing ${allSkills.length} core competencies across frontend, backend, and development operations, built dynamically from cloud configurations.`;
        renderSkills('all');
        setupSkillTabFilters();
      }
    } catch (error) {
      console.error('⚠️ Could not load dynamic skills database:', error);
    }
  }

  function renderSkills(categoryFilter) {
    const skillsGrid = document.getElementById('skills-grid');
    skillsGrid.innerHTML = '';

    const filtered = categoryFilter === 'all' 
      ? allSkills 
      : allSkills.filter(s => s.category === categoryFilter);

    if (filtered.length === 0) {
      skillsGrid.innerHTML = `
        <div class="col-span-full py-12 text-center text-slate-500 text-sm">
          No skills registered in this category.
        </div>
      `;
      return;
    }

    filtered.forEach(skill => {
      const card = document.createElement('div');
      card.className = 'skill-card p-6 bg-slate-900/30 border border-slate-800/80 rounded-2xl flex flex-col justify-between animate-fadeIn';
      
      // Map icon strings to Lucide icon definitions
      let iconName = 'code';
      if (skill.icon) {
        iconName = skill.icon.toLowerCase();
      }

      card.innerHTML = `
        <div class="flex items-center justify-between mb-4">
          <div class="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <i data-lucide="${iconName}" class="w-5 h-5"></i>
          </div>
          <span class="font-mono text-sm text-slate-300 font-bold">${skill.percentage}%</span>
        </div>
        <div>
          <h4 class="font-display font-bold text-white text-sm mb-1.5">${skill.name}</h4>
          <span class="text-xs text-slate-500 uppercase tracking-widest font-semibold">${skill.category}</span>
          <div class="skill-bar-container">
            <div class="skill-bar-fill" style="width: ${skill.percentage}%"></div>
          </div>
        </div>
      `;
      skillsGrid.appendChild(card);
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function setupSkillTabFilters() {
    const tabs = document.querySelectorAll('.skill-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const category = tab.getAttribute('data-category');
        renderSkills(category);
      });
    });
  }

  /* ==========================================================================
     5. Fetch & Filter Projects
     ========================================================================= */
  async function fetchProjects() {
    try {
      const response = await fetch('/api/projects');
      const json = await response.json();
      
      if (json.success && json.data) {
        allProjects = json.data;
        renderProjects('all');
        setupProjectTabFilters();
      }
    } catch (error) {
      console.error('⚠️ Could not load dynamic projects database:', error);
    }
  }

  function renderProjects(categoryFilter) {
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = '';

    const filtered = categoryFilter === 'all'
      ? allProjects
      : allProjects.filter(p => p.category === categoryFilter);

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `
        <div class="col-span-full py-16 text-center text-slate-500 text-sm">
          No projects registered in this category.
        </div>
      `;
      return;
    }

    filtered.forEach(project => {
      const card = document.createElement('div');
      card.className = 'project-card animate-slideUp';
      
      card.innerHTML = `
        <div class="project-image-container">
          <img src="${project.image}" alt="${project.title}" class="project-image">
          <div class="absolute inset-0 bg-slate-950/45 opacity-0 hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
            <a href="${project.demoUrl}" target="_blank" rel="noopener" class="p-3 bg-indigo-600 rounded-full text-white hover:bg-indigo-500 hover:scale-105 transition-all shadow-lg" title="Live Preview">
              <i data-lucide="external-link" class="w-5 h-5"></i>
            </a>
            <a href="${project.githubUrl}" target="_blank" rel="noopener" class="p-3 bg-slate-900 rounded-full text-slate-200 hover:bg-slate-800 hover:scale-105 transition-all shadow-lg border border-slate-800" title="View Repository">
              <i data-lucide="github" class="w-5 h-5"></i>
            </a>
          </div>
          ${project.featured ? `
            <div class="absolute top-4 left-4 px-3 py-1 rounded-full bg-indigo-600 border border-indigo-400 text-white text-[10px] font-bold uppercase tracking-widest shadow-lg">
              Featured Build
            </div>
          ` : ''}
        </div>
        <div class="p-6 flex flex-col flex-grow justify-between gap-4">
          <div class="flex flex-col gap-2">
            <span class="text-[10px] text-slate-500 font-bold uppercase tracking-wider">${project.category}</span>
            <h3 class="font-display font-bold text-white text-lg tracking-tight hover:text-indigo-400 transition-colors">
              <a href="${project.demoUrl}" target="_blank">${project.title}</a>
            </h3>
            <p class="text-xs text-slate-400 leading-relaxed">${project.description}</p>
          </div>
          
          <div class="flex flex-col gap-4">
            <div class="flex flex-wrap gap-1.5">
              ${project.technologies.map(tech => `<span class="tag-badge">${tech}</span>`).join('')}
            </div>
            
            <div class="flex items-center justify-between pt-4 border-t border-slate-800/60 text-xs">
              <a href="${project.demoUrl}" target="_blank" class="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1">
                Live Demo <i data-lucide="arrow-up-right" class="w-3 h-3"></i>
              </a>
              <a href="${project.githubUrl}" target="_blank" class="text-slate-400 hover:text-white flex items-center gap-1.5">
                <i data-lucide="github" class="w-3.5 h-3.5"></i> Repository
              </a>
            </div>
          </div>
        </div>
      `;
      
      projectsGrid.appendChild(card);
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function setupProjectTabFilters() {
    const tabs = document.querySelectorAll('.project-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const category = tab.getAttribute('data-category');
        renderProjects(category);
      });
    });
  }

  /* ==========================================================================
     6. AJAX Contact Form Handler
     ========================================================================== */
  function initContactForm() {
    const form = document.getElementById('portfolio-contact-form');
    const alertBox = document.getElementById('contact-alert');
    const alertIcon = document.getElementById('alert-icon');
    const alertTitle = document.getElementById('alert-title');
    const alertMsg = document.getElementById('alert-msg');
    const alertList = document.getElementById('alert-list');
    const submitBtn = document.getElementById('form-submit-btn');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Hide alert box initially
      alertBox.classList.add('hidden');
      alertList.classList.add('hidden');
      alertList.innerHTML = '';

      // Extrapolate input values
      const nameVal = document.getElementById('name').value.trim();
      const emailVal = document.getElementById('email').value.trim();
      const subjectVal = document.getElementById('subject').value.trim();
      const messageVal = document.getElementById('message').value.trim();

      // Client-side quick check
      const errors = [];
      if (nameVal.length < 2) errors.push('Name must be at least 2 characters.');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) errors.push('Please enter a valid email address.');
      if (subjectVal.length < 3) errors.push('Subject must be at least 3 characters.');
      if (messageVal.length < 10) errors.push('Message must be at least 10 characters.');

      if (errors.length > 0) {
        displayAlert('error', 'Form validation failed', 'Please correct the highlighted issues:', errors);
        return;
      }

      // Enter loading state
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin inline-block"></span> Sending Message...`;
      
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: nameVal,
            email: emailVal,
            subject: subjectVal,
            message: messageVal
          })
        });

        const json = await response.json();

        if (response.ok && json.success) {
          // Success Response
          displayAlert('success', 'Message Transmitted!', json.message);
          form.reset();
        } else {
          // Validation/Server Failure from API
          const serverErrors = json.errors ? json.errors.map(err => err.message) : [];
          displayAlert('error', json.message || 'Transmission failed', 'Please retry after checking fields:', serverErrors);
        }
      } catch (err) {
        console.error('💥 Fetch transmission error:', err);
        displayAlert('error', 'Network Connection Timeout', 'The contact form server seems offline or timed out. Please try again later.');
      } finally {
        // Exit loading state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        if (window.lucide) window.lucide.createIcons();
      }
    });

    function displayAlert(type, title, text, detailList = []) {
      alertBox.className = ''; // reset classes
      alertBox.classList.add('flex', 'p-4', 'rounded-xl', 'mb-6', 'text-sm', 'items-start', 'gap-3', 'border', 'transition-all', 'animate-fadeIn', type);
      
      // Set Icons
      if (type === 'success') {
        alertIcon.setAttribute('data-lucide', 'check-circle');
      } else {
        alertIcon.setAttribute('data-lucide', 'alert-circle');
      }
      
      alertTitle.textContent = title;
      alertMsg.textContent = text;

      if (detailList.length > 0) {
        alertList.innerHTML = '';
        detailList.forEach(err => {
          const li = document.createElement('li');
          li.textContent = err;
          alertList.appendChild(li);
        });
        alertList.classList.remove('hidden');
      } else {
        alertList.classList.add('hidden');
      }

      alertBox.classList.remove('hidden');
      
      if (window.lucide) {
        window.lucide.createIcons();
      }
      
      // Scroll smoothly to alert box
      alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
});
