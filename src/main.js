
    let allBookmarks = [];
    let currentSort = 'recent';
    
    const sampleData = {
      bookmarks:[
  {
    id: 1,
    title: "GitHub",
    url: "https://github.com",
    favicon: "https://github.githubassets.com/favicons/favicon.png",
    description: "Where the world builds software. Millions of developers and companies build, ship, and maintain their software on GitHub.",
    tags: ["Tools", "Community", "Git"],
    pinned: false,
    isArchived: false,
    visitCount: 108,
    createdAt: "24JAN",
    lastVisited: "22SEP"
  },
  {
    id: 2,
    title: "Stack Overflow",
    url: "https://stackoverflow.com",
    favicon: "https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico",
    description: "The largest, most trusted online community for developers to learn, share their knowledge, and build their careers.",
    tags: ["Community", "Reference", "Tips"],
    pinned: false,
    isArchived: false,
    visitCount: 2,
    createdAt: "25JAN",
    lastVisited: "30SEP"
  },
  {
    id: 3,
    title: "MDN Web Docs",
    url: "https://developer.mozilla.org",
    favicon: "https://developer.mozilla.org/favicon-48x48.png",
    description: "The MDN Web Docs site provides information about Open Web technologies including HTML, CSS, and APIs for both Web sites and progressive web apps.",
    tags: ["Reference", "HTML", "CSS", "JavaScript"],
    pinned: true,
    isArchived: false,
    visitCount: 352,
    createdAt: "26JAN",
    lastVisited: "29SEP"
  },
  {
    id: 4,
    title: "CSS-Tricks",
    url: "https://css-tricks.com",
    favicon: "https://css-tricks.com/apple-touch-icon.png",
    description: "Daily articles about CSS, HTML, JavaScript, and all things related to web design and development.",
    tags: ["CSS", "Tutorial", "Tips"],
    pinned: false,
    isArchived: false,
    visitCount: 89,
    createdAt: "20FEB",
    lastVisited: "12OCT"
  },
  {
    id: 5,
    title: "Frontend Mentor",
    url: "https://www.frontendmentor.io",
    favicon: "https://www.frontendmentor.io/static/favicon/favicon-32x32.png",
    description: "Improve your front-end coding skills by building real projects. Solve real-world HTML, CSS and JavaScript challenges whilst working to professional designs.",
    tags: ["Practice", "Learning", "Community"],
    pinned: true,
    isArchived: false,
    visitCount: 47,
    createdAt: "23FEB",
    lastVisited: "14OCT"
  },
  {
    id: 6,
    title: "Smashing Magazine",
    url: "https://www.smashingmagazine.com",
    favicon: "https://www.smashingmagazine.com/images/favicon/apple-touch-icon.png",
    description: "For web designers and developers. Articles on CSS, JavaScript, front-end, UX, design systems, and more.",
    tags: ["Design", "Tutorial", "Performance"],
    pinned: false,
    isArchived: false,
    visitCount: 23,
    createdAt: "25FEB",
    lastVisited: "15OCT"
  },
  {
    id: 7,
    title: "Can I Use",
    url: "https://caniuse.com",
    favicon: "https://caniuse.com/img/favicon-128.png",
    description: "Support tables for HTML5, CSS3, etc. Check browser compatibility for web technologies.",
    tags: ["Tools", "Reference", "Compatibility"],
    pinned: false,
    isArchived: false,
    visitCount: 67,
    createdAt: "27FEB",
    lastVisited: "NOT VISITED"
  },
  {
    id: 8,
    title: "CodePen",
    url: "https://codepen.io",
    favicon: "https://blog.codepen.io/favicon.ico",
    description: "An online code editor and social development environment for front-end designers and developers.",
    tags: ["Tools", "Practice", "Community"],
    pinned: false,
    isArchived: false,
    visitCount: 34,
    createdAt: "28FEB",
    lastVisited: "13DEC"
  },
  {
    id: 9,
    title: "CSS Grid Garden",
    url: "https://cssgridgarden.com",
    favicon: "https://cssgridgarden.com/favicon.ico",
    description: "A game for learning CSS grid layout. Grow your carrot garden by writing CSS grid code.",
    tags: ["CSS", "Practice", "Layout"],
    pinned: false,
    isArchived: false,
    visitCount: 8,
    createdAt: "27APR",
    lastVisited: "14NOV"
  },
  {
    id: 10,
    title: "Flexbox Froggy",
    url: "https://flexboxfroggy.com",
    favicon: "https://flexboxfroggy.com/favicon.ico",
    description: "A game where you help Froggy and friends by writing CSS flexbox code.",
    tags: ["CSS", "Practice", "Layout"],
    pinned: false,
    isArchived: true,
    visitCount: 12,
    createdAt: "6JUN",
    lastVisited: "19NOV"
  },
  {
    id: 11,
    title: "freeCodeCamp",
    url: "https://www.freecodecamp.org",
    favicon: "https://www.freecodecamp.org/favicon-32x32.png",
    description: "Learn to code for free. Build projects. Earn certifications. An open source community that helps you learn to code with free online courses and certifications.",
    tags: ["Learning", "Practice", "Community"],
    pinned: false,
    isArchived: true,
    visitCount: 28,
    createdAt: "5SEP",
    lastVisited: "27NOV"
  },
  {
    id: 12,
    title: "JavaScript.info",
    url: "https://javascript.info",
    favicon: "https://javascript.info/img/favicon/favicon.png",
    description: "The Modern JavaScript Tutorial. How it's done now. From the basics to advanced topics with simple, but detailed explanations.",
    tags: ["JavaScript", "Tutorial", "Learning"],
    pinned: false,
    isArchived: false,
    visitCount: 41,
    createdAt: "23DEC",
    lastVisited: "NOT VISITED"
  },
  {
    id: 13,
    title: "Dev.to",
    url: "https://dev.to",
    favicon: "https://practicaldev-herokuapp-com.freetls.fastly.net/assets/devlogo-pwa-512.png",
    description: "A constructive and inclusive social network for software developers. Share knowledge and grow your career.",
    tags: ["Community", "Learning", "Tips"],
    pinned: false,
    isArchived: false,
    visitCount: 19,
    createdAt: "30APR",
    lastVisited: "18NOV"
  },
  {
    id: 14,
    title: "Tailwind CSS",
    url: "https://tailwindcss.com",
    favicon: "https://tailwindcss.com/favicons/favicon-32x32.png",
    description: "A utility-first CSS framework for rapidly building modern websites without ever leaving your HTML.",
    tags: ["CSS", "Framework", "Tools"],
    pinned: false,
    isArchived: false,
    visitCount: 52,
    createdAt: "22FEB",
    lastVisited: "14NOV"
  },
  {
    id: 15,
    title: "Web.dev",
    url: "https://web.dev",
    favicon: "https://web.dev/images/favicon.ico",
    description: "Guidance to build modern web experiences that work on any browser. Learn about web vitals, PWAs, and more.",
    tags: ["Performance", "Learning", "Tips"],
    pinned: false,
    isArchived: false,
    visitCount: 15,
    createdAt: "30APR",
    lastVisited: "12DEC"
  },
  {
    id: 16,
    title: "Claude",
    url: "https://claude.ai",
    favicon: "https://claude.ai/favicon.ico",
    description: "An AI assistant created by Anthropic that can help with analysis, writing, coding, math, and creative tasks through natural conversation.",
    tags: ["Tools", "AI", "Learning"],
    pinned: false,
    isArchived: false,
    visitCount: 73,
    createdAt: "23JAN",
    lastVisited: "15NOV"
  },
  {
    id: 17,
    title: "React Docs",
    url: "https://react.dev",
    favicon: "https://react.dev/favicon.ico",
    description: "The library for web and native user interfaces. Build user interfaces out of individual pieces called components.",
    tags: ["JavaScript", "Framework", "Reference"],
    pinned: false,
    isArchived: true,
    visitCount: 0,
    createdAt: "23FEB",
    lastVisited: "NOT VISITED"
  },
  {
    id: 18,
    title: "Flexbox Zombies",
    url: "https://mastery.games/flexboxzombies",
    favicon: "https://mastery.games/assets/favicon.ico",
    description: "Master flexbox layout in CSS by playing a survival game. Use flexbox to position your crossbow and survive the zombie apocalypse.",
    tags: ["CSS", "Practice", "Layout"],
    pinned: false,
    isArchived: false,
    visitCount: 6,
    createdAt: "23FEB",
    lastVisited: "17NOV"
  }
]

    }
    
       
    ;

    // Character counter
    const bookmarkDesc = document.getElementById('bookmarkDesc');
    const charCount = document.getElementById('charCount');
    if (bookmarkDesc) {
      bookmarkDesc.addEventListener('input', () => {
        charCount.textContent = bookmarkDesc.value.length;
      });
    }

    // Create card function
    function createCard(bookmark) {
      const card = document.createElement('div');
      card.className = "bg-white rounded-xl p-4 shadow-sm border border-gray-200 flex flex-col h-[330px] relative";
      card.innerHTML = `
        <div class="border-b-2 mb-2 pb-2 flex justify-between items-start">
          <div class="flex gap-3 flex-1 min-w-0">
            <div class="w-8 h-8 ">
              <img src="${bookmark.favicon}" alt="favicon" class="w-full h-full object-contain" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22%3E%3Cpath d=%22M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71%22/%3E%3Cpath d=%22M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71%22/%3E%3C/svg%3E'">
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="text-base font-semibold truncate">${bookmark.title}</h3>
              <a href="${bookmark.url}" target="_blank" class="text-xs text-gray-500 hover:underline truncate block">${bookmark.url}</a>
            </div>
          </div>
          
          <div class="relative ml-2">
            <button class="menu-btn text-gray-500 hover:text-gray-700 p-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="w-5 h-5" viewBox="0 0 16 16">
                <path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>
              </svg>
            </button>
            
            <div class="dropdown-menu absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-xl hidden" style="z-index: 50;">
              <ul class="text-sm text-gray-700 py-1">
                <li>
                  <a href="${bookmark.url}" target="_blank" class="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
                    <i class="bi bi-box-arrow-up-right"></i> Visit
                  </a>
                </li>
                <li>
                  <button class="copy-url flex items-center gap-2 w-full text-left px-4 py-2 hover:bg-gray-100" data-url="${bookmark.url}">
                    <i class="bi bi-link-45deg"></i> Copy URL
                  </button>
                </li>
                <li>
                  <button class="pin-btn flex items-center gap-2 w-full text-left px-4 py-2 hover:bg-gray-100" data-id="${bookmark.id}">
                    <i class="bi bi-${bookmark.isPinned ? 'pin-fill' : 'pin-angle'}"></i> ${bookmark.isPinned ? 'Unpin' : 'Pin'}
                  </button>
                </li>
                <li>
                  <button class="edit-btn flex items-center gap-2 w-full text-left px-4 py-2 hover:bg-gray-100" data-id="${bookmark.id}">
                    <i class="bi bi-pencil"></i> Edit
                  </button>
                </li>
                <li>
                  <button class="archive-btn flex items-center gap-2 w-full text-left px-4 py-2 hover:bg-gray-100" data-id="${bookmark.id}">
                    <i class="bi bi-archive"></i> ${bookmark.isArchived ? 'Unarchive' : 'Archive'}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="flex-1 overflow-auto mb-3">
          <p class="text-sm text-gray-600">${bookmark.description}</p>
        </div>

        <div class="flex gap-2 flex-wrap mb-3">
          ${bookmark.tags.slice(0, 3).map(tag => `<span class="bg-sky-50 text-gray-700 px-2 py-1 rounded text-xs">${tag}</span>`).join('')}
        </div>

        <div class="text-xs text-gray-400 flex gap-3 border-t pt-2 mt-auto">
          <span><i class="bi bi-eye-fill"></i> ${bookmark.visitCount}</span>
          <span><i class="bi bi-calendar-check"></i> ${bookmark.createdAt}</span>
          <span><i class="bi bi-clock"></i> ${bookmark.lastVisited}</span>
          ${bookmark.isArchived ? '<span class="bg-sky-50 text-gray-700 px-2 py-0.5 rounded ml-auto">Archived</span>' : ''}
        </div>
      `;
      return card;
    }

    // Sort bookmarks
    function sortBookmarks(bookmarks) {
      const sorted = [...bookmarks];
      if (currentSort === 'recent') {
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else if (currentSort === 'visited') {
        sorted.sort((a, b) => new Date(b.lastVisited) - new Date(a.lastVisited));
      } else if (currentSort === 'most') {
        sorted.sort((a, b) => b.visitCount - a.visitCount);
      }
      return sorted;
    }

    // Display bookmarks
    function displayBookmarks(bookmarks, container) {
      container.innerHTML = '';
      
      if (bookmarks.length === 0) {
        container.innerHTML = '<p class="col-span-full text-center text-gray-500 py-10">No bookmarks found</p>';
        return;
      }
      
      const sorted = sortBookmarks(bookmarks);
      
      sorted.forEach(bookmark => {
        container.appendChild(createCard(bookmark));
      });
      
      // Add event listeners for dropdown menus
      document.querySelectorAll('.menu-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const dropdown = btn.nextElementSibling;
          document.querySelectorAll('.dropdown-menu').forEach(d => {
            if (d !== dropdown) d.classList.add('hidden');
          });
          dropdown.classList.toggle('hidden');
        });
      });

      // Copy URL functionality
      document.querySelectorAll('.copy-url').forEach(btn => {
        btn.addEventListener('click', () => {
          const url = btn.dataset.url;
          navigator.clipboard.writeText(url).then(() => {
            alert('URL copied to clipboard!');
          });
        });
      });

      // Pin functionality
      document.querySelectorAll('.pin-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = parseInt(btn.dataset.id);
          const bookmark = allBookmarks.find(b => b.id === id);
          if (bookmark) {
            bookmark.isPinned = !bookmark.isPinned;
            saveBookmarks();
            filterAndDisplayBookmarks();
          }
        });
      });

      // Archive functionality
      document.querySelectorAll('.archive-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = parseInt(btn.dataset.id);
          const bookmark = allBookmarks.find(b => b.id === id);
          if (bookmark) {
            bookmark.isArchived = !bookmark.isArchived;
            saveBookmarks();
            filterAndDisplayBookmarks();
            alert(bookmark.isArchived ? 'Bookmark archived!' : 'Bookmark unarchived!');
          }
        });
      });
    }

    const cardBox = document.getElementById('cardBox');
    const Archivedx = document.getElementById('Archivedx');

    // Load bookmarks from localStorage or use sample data
    function loadBookmarks() {
      const saved = localStorage.getItem('bookmarks');
      if (saved) {
        allBookmarks = JSON.parse(saved);
      } else {
        allBookmarks = sampleData.bookmarks;
      }
      displayBookmarks(allBookmarks.filter(b => !b.isArchived), cardBox);
    }

    // Save bookmarks to localStorage
    function saveBookmarks() {
      localStorage.setItem('bookmarks', JSON.stringify(allBookmarks));
    }

    // Load on page load
    loadBookmarks();

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', () => {
      filterAndDisplayBookmarks();
    });

    // Tag filter functionality
    let selectedTags = [];
    document.querySelectorAll('.tag-checkbox').forEach(checkbox => {
      checkbox.addEventListener('change', () => {
        selectedTags = Array.from(document.querySelectorAll('.tag-checkbox:checked'))
          .map(cb => cb.value);
        filterAndDisplayBookmarks();
      });
    });

    // Combined filter function
    function filterAndDisplayBookmarks() {
      const searchText = searchInput.value.toLowerCase();
      const currentView = cardBox.classList.contains('hidden') ? 'archived' : 'home';
      
      let filtered = allBookmarks.filter(b => {
        // Filter by archive status
        const matchesView = currentView === 'home' ? !b.isArchived : b.isArchived;
        
        // Filter by search text
        const matchesSearch = b.title.toLowerCase().includes(searchText);
        
        // Filter by tags (if any selected)
        const matchesTags = selectedTags.length === 0 || 
          selectedTags.some(tag => b.tags.includes(tag));
        
        return matchesView && matchesSearch && matchesTags;
      });
      
      if (currentView === 'home') {
        displayBookmarks(filtered, cardBox);
      } else {
        displayBookmarks(filtered, Archivedx);
      }
    }

    // Sort dropdown
    const menuButton = document.getElementById('menu-button');
    const dropdown = document.getElementById('dropdown');
    menuButton.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('hidden');
    });

    // Sort options
    document.querySelectorAll('.sort-option').forEach(option => {
      option.addEventListener('click', (e) => {
        e.preventDefault();
        currentSort = option.dataset.sort;
        dropdown.classList.add('hidden');
        filterAndDisplayBookmarks();
      });
    });

    // Home/Archived navigation
    window.homeF = function() {
      cardBox.classList.remove('hidden');
      Archivedx.classList.add('hidden');
      document.querySelectorAll('.HomeArchived')[0].classList.add('bg-gray-200');
      document.querySelectorAll('.HomeArchived')[1].classList.remove('bg-gray-200');
      searchInput.value = '';
      selectedTags = [];
      document.querySelectorAll('.tag-checkbox').forEach(cb => cb.checked = false);
      filterAndDisplayBookmarks();
    }

    window.archivedF = function() {
      cardBox.classList.add('hidden');
      Archivedx.classList.remove('hidden');
      Archivedx.classList.add('grid');
      document.querySelectorAll('.HomeArchived')[1].classList.add('bg-gray-200');
      document.querySelectorAll('.HomeArchived')[0].classList.remove('bg-gray-200');
      searchInput.value = '';
      selectedTags = [];
      document.querySelectorAll('.tag-checkbox').forEach(cb => cb.checked = false);
      filterAndDisplayBookmarks();
    }

    // Modal controls
    const addBookMark = document.getElementById('addBookMark');
    const addBookmarkBtn = document.getElementById('addBookmarkBtn');
    addBookmarkBtn.addEventListener('click', () => {
      addBookMark.classList.remove('hidden');
    });

    document.getElementById('CancelBookMark1').addEventListener('click', () => {
      addBookMark.classList.add('hidden');
    });
    document.getElementById('CancelBookMark2').addEventListener('click', () => {
      addBookMark.classList.add('hidden');
    });

    // Form submission
    document.getElementById('bookmarkForm').addEventListener('submit', (e) => {
      e.preventDefault();
      
      const title = document.getElementById('bookmarkTitle').value;
      const desc = document.getElementById('bookmarkDesc').value;
      const url = document.getElementById('bookmarkURL').value;
      const tags = document.getElementById('bookmarkTags').value.split(',').map(t => t.trim());
      
      // Generate unique ID
      const maxId = allBookmarks.length > 0 ? Math.max(...allBookmarks.map(b => b.id)) : 0;
      
      const newBookmark = {
        id: maxId + 1,
        title,
        url,
        description: desc,
        favicon: `https://www.google.com/s2/favicons?domain=${url}&sz=32`,
        tags,
        visitCount: 0,
        createdAt: new Date().toISOString().split('T')[0],
        lastVisited: new Date().toISOString().split('T')[0],
        isArchived: false,
        isPinned: false
      };
      
      allBookmarks.push(newBookmark);
      saveBookmarks(); // Save to localStorage
      filterAndDisplayBookmarks();
      
      // Reset form
      document.getElementById('bookmarkForm').reset();
      charCount.textContent = '0';
      
      alert('Bookmark added successfully!');
      addBookMark.classList.add('hidden');
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
      document.querySelectorAll('.dropdown-menu').forEach(d => d.classList.add('hidden'));
      dropdown.classList.add('hidden');
    });
