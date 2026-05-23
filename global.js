  // Category Data
        const categories = [
            { 
                id: 1, 
                name: "Electronics", 
                count: "12,450+ Products", 
                icon: "fas fa-laptop",
                description: "Computers, smartphones, audio devices, and more"
            },
            { 
                id: 2, 
                name: "Machinery", 
                count: "8,732+ Products", 
                icon: "fas fa-cogs",
                description: "Industrial equipment and manufacturing tools"
            },
            { 
                id: 3, 
                name: "Home & Garden", 
                count: "15,621+ Products", 
                icon: "fas fa-home",
                description: "Furniture, decor, and outdoor equipment"
            },
            { 
                id: 4, 
                name: "Automotive", 
                count: "7,234+ Products", 
                icon: "fas fa-car",
                description: "Vehicle parts and accessories"
            },
            { 
                id: 5, 
                name: "Sports & Entertainment", 
                count: "6,543+ Products", 
                icon: "fas fa-football-ball",
                description: "Sports equipment and entertainment devices"
            },
            { 
                id: 6, 
                name: "Tools & Hardware", 
                count: "9,321+ Products", 
                icon: "fas fa-tools",
                description: "Hand tools, power tools, and hardware"
            },
            { 
                id: 7, 
                name: "Apparel", 
                count: "23,891+ Products", 
                icon: "fas fa-tshirt",
                description: "Clothing and fashion accessories"
            },
            { 
                id: 8, 
                name: "Health & Beauty", 
                count: "8,456+ Products", 
                icon: "fas fa-heartbeat",
                description: "Wellness products and beauty supplies"
            },
            { 
                id: 9, 
                name: "Industrial Supplies", 
                count: "5,432+ Products", 
                icon: "fas fa-industry",
                description: "Raw materials and industrial components"
            },
            { 
                id: 10, 
                name: "Packaging & Printing", 
                count: "3,987+ Products", 
                icon: "fas fa-print",
                description: "Packaging materials and printing services"
            },
            { 
                id: 11, 
                name: "Food & Beverage", 
                count: "4,567+ Products", 
                icon: "fas fa-utensils",
                description: "Food products and beverages"
            },
            { 
                id: 12, 
                name: "Office Supplies", 
                count: "2,345+ Products", 
                icon: "fas fa-briefcase",
                description: "Office furniture and stationery"
            }
        ];

        // Notification Data
        const notifications = [
            {
                id: 1,
                title: "New Supplier Registered",
                message: "ABC Manufacturing Co. has joined Global Martz as a verified supplier",
                time: "5 minutes ago",
                read: false,
                type: "supplier"
            },
            {
                id: 2,
                title: "Order Status Updated",
                message: "Your order #ORD-78945 has been shipped and is on its way",
                time: "2 hours ago",
                read: false,
                type: "order"
            },
            {
                id: 3,
                title: "Price Drop Alert",
                message: "Price has dropped for 'Industrial Sewing Machine' by 15%",
                time: "1 day ago",
                read: false,
                type: "price"
            },
            {
                id: 4,
                title: "New Message Received",
                message: "You have a new message from Shenzhen Electronics Co.",
                time: "2 days ago",
                read: true,
                type: "message"
            },
            {
                id: 5,
                title: "RFQ Response Received",
                message: "3 suppliers have responded to your Request for Quotation",
                time: "3 days ago",
                read: true,
                type: "rfq"
            }
        ];

        // DOM Elements
        const categoryGrid = document.getElementById('categoryGrid');
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        const searchCategory = document.getElementById('searchCategory');
        const selectedCategory = document.getElementById('selectedCategory');
        const categoryOptions = document.querySelectorAll('.category-option');
        const navItems = document.querySelectorAll('.nav-item');
        const accountDropdown = document.getElementById('accountDropdown');
        const loginModal = document.getElementById('loginModal');
        const signupModal = document.getElementById('signupModal');
        const signInBtn = document.getElementById('signInBtn');
        const joinFreeBtn = document.getElementById('joinFreeBtn');
        const closeLoginModal = document.getElementById('closeLoginModal');
        const closeSignupModal = document.getElementById('closeSignupModal');
        const switchToSignup = document.getElementById('switchToSignup');
        const switchToLogin = document.getElementById('switchToLogin');
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        const logoutBtn = document.getElementById('logoutBtn');
        const navBell = document.getElementById('navBell');
        const notificationBadge = document.getElementById('notificationBadge');
        const notificationList = document.getElementById('notificationList');
        const markAllRead = document.getElementById('markAllRead');

        // State
        let currentUser = null;
        let selectedCategoryValue = 'all';
        let unreadNotifications = notifications.filter(n => !n.read).length;

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            displayCategories();
            displayNotifications();
            updateNotificationBadge();
            setupEventListeners();
        });

        // Display categories
        function displayCategories() {
            categoryGrid.innerHTML = '';
            
            categories.forEach(category => {
                const categoryCard = document.createElement('div');
                categoryCard.className = 'category-card';
                categoryCard.setAttribute('data-category', category.name.toLowerCase().replace(' & ', '-').replace(' ', '-'));
                categoryCard.innerHTML = `
                    <div class="category-icon">
                        <i class="${category.icon}"></i>
                    </div>
                    <div class="category-name">${category.name}</div>
                    <div class="category-description">${category.description}</div>
                    <div class="category-count">${category.count}</div>
                `;
                categoryGrid.appendChild(categoryCard);
            });
        }

        // Display notifications
        function displayNotifications() {
            notificationList.innerHTML = '';
            
            if (notifications.length === 0) {
                notificationList.innerHTML = `
                    <div class="notification-empty">
                        <i class="fas fa-bell-slash"></i>
                        <p>No notifications yet</p>
                    </div>
                `;
                return;
            }
            
            notifications.forEach(notification => {
                const notificationItem = document.createElement('div');
                notificationItem.className = `notification-item ${notification.read ? '' : 'unread'}`;
                notificationItem.setAttribute('data-id', notification.id);
                notificationItem.innerHTML = `
                    <div class="notification-title">${notification.title}</div>
                    <div class="notification-message">${notification.message}</div>
                    <div class="notification-time">${notification.time}</div>
                `;
                notificationList.appendChild(notificationItem);
            });
        }

        // Update notification badge
        function updateNotificationBadge() {
            unreadNotifications = notifications.filter(n => !n.read).length;
            if (unreadNotifications > 0) {
                notificationBadge.textContent = unreadNotifications;
                notificationBadge.style.display = 'flex';
            } else {
                notificationBadge.style.display = 'none';
            }
        }

        // Setup event listeners
        function setupEventListeners() {
            // Navigation category selection
            navItems.forEach(item => {
                item.addEventListener('click', function() {
                    const category = this.getAttribute('data-category');
                    
                    // Update active state
                    navItems.forEach(nav => nav.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Update search category
                    updateSelectedCategory(category);
                    
                    // Show notification
                    if (category === 'all') {
                        showNotification('Showing all categories');
                    } else {
                        showNotification(`Showing ${this.textContent} category`);
                    }
                });
            });
            
            // Category cards click
            document.querySelectorAll('.category-card').forEach(card => {
                card.addEventListener('click', function() {
                    const category = this.getAttribute('data-category');
                    const categoryName = this.querySelector('.category-name').textContent;
                    
                    // Update navigation
                    navItems.forEach(nav => {
                        nav.classList.remove('active');
                        if (nav.getAttribute('data-category') === category) {
                            nav.classList.add('active');
                        }
                    });
                    
                    // Update search category
                    updateSelectedCategory(category);
                    
                    // Show notification
                    showNotification(`Selected ${categoryName} category`);
                });
            });
            
            // Search functionality
            searchInput.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase();
                filterCategories(searchTerm);
            });
            
            // Search button
            searchBtn.addEventListener('click', function() {
                const searchTerm = searchInput.value.toLowerCase();
                filterCategories(searchTerm);
                
                if (searchTerm) {
                    showNotification(`Searching for "${searchTerm}" in ${selectedCategory.textContent}`);
                }
            });
            
            // Enter key for search
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    searchBtn.click();
                }
            });
            
            // Category dropdown
            searchCategory.addEventListener('click', function(e) {
                e.stopPropagation();
                this.classList.toggle('active');
            });
            
            // Category options
            categoryOptions.forEach(option => {
                option.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const category = this.getAttribute('data-category');
                    const categoryName = this.querySelector('span').textContent;
                    
                    // Update selected category
                    selectedCategoryValue = category;
                    
                    // Update selected category display
                    categoryOptions.forEach(opt => opt.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Update search category text
                    selectedCategory.textContent = categoryName;
                    
                    // Update navigation
                    navItems.forEach(nav => {
                        nav.classList.remove('active');
                        if (nav.getAttribute('data-category') === category) {
                            nav.classList.add('active');
                        }
                    });
                    
                    // Show notification
                    if (category === 'all') {
                        showNotification('Showing all categories');
                    } else {
                        showNotification(`Selected ${categoryName} category`);
                    }
                    
                    // Close dropdown
                    searchCategory.classList.remove('active');
                    
                    // Clear search
                    searchInput.value = '';
                    filterCategories('');
                });
            });
            
            // Close dropdowns when clicking outside
            document.addEventListener('click', function(e) {
                if (!searchCategory.contains(e.target)) {
                    searchCategory.classList.remove('active');
                }
                if (!accountDropdown.contains(e.target)) {
                    accountDropdown.classList.remove('active');
                }
                if (!navBell.contains(e.target)) {
                    navBell.classList.remove('active');
                }
            });
            
            // Account dropdown
            accountDropdown.addEventListener('click', function(e) {
                e.stopPropagation();
                this.classList.toggle('active');
            });
            
            // Notification bell
            navBell.addEventListener('click', function(e) {
                e.stopPropagation();
                this.classList.toggle('active');
            });
            
            // Mark all as read
            markAllRead.addEventListener('click', function(e) {
                e.stopPropagation();
                notifications.forEach(notification => {
                    notification.read = true;
                });
                displayNotifications();
                updateNotificationBadge();
                showNotification('All notifications marked as read');
            });
            
            // Notification item click
            notificationList.addEventListener('click', function(e) {
                const notificationItem = e.target.closest('.notification-item');
                if (notificationItem) {
                    const notificationId = parseInt(notificationItem.getAttribute('data-id'));
                    const notification = notifications.find(n => n.id === notificationId);
                    
                    if (notification && !notification.read) {
                        notification.read = true;
                        notificationItem.classList.remove('unread');
                        updateNotificationBadge();
                        showNotification(`Notification marked as read: ${notification.title}`);
                    }
                }
            });
            
            // Modal functionality
            signInBtn.addEventListener('click', function(e) {
                e.preventDefault();
                loginModal.classList.add('active');
            });
            
            joinFreeBtn.addEventListener('click', function(e) {
                e.preventDefault();
                signupModal.classList.add('active');
            });
            
            closeLoginModal.addEventListener('click', function() {
                loginModal.classList.remove('active');
            });
            
            closeSignupModal.addEventListener('click', function() {
                signupModal.classList.remove('active');
            });
            
            switchToSignup.addEventListener('click', function(e) {
                e.preventDefault();
                loginModal.classList.remove('active');
                signupModal.classList.add('active');
            });
            
            switchToLogin.addEventListener('click', function(e) {
                e.preventDefault();
                signupModal.classList.remove('active');
                loginModal.classList.add('active');
            });
            
            // Form submissions
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;
                
                // Simple validation
                if (email && password) {
                    // In a real app, you would send this to a server
                    currentUser = {
                        name: email.split('@')[0],
                        email: email
                    };
                    
                    // Update UI for logged-in user
                    updateUserUI();
                    
                    // Close modal and show success message
                    loginModal.classList.remove('active');
                    showNotification('Successfully signed in!');
                    
                    // Reset form
                    this.reset();
                }
            });
            
            signupForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const name = document.getElementById('signupName').value;
                const email = document.getElementById('signupEmail').value;
                const password = document.getElementById('signupPassword').value;
                const company = document.getElementById('signupCompany').value;
                const phone = document.getElementById('signupPhone').value;
                
                // Simple validation
                if (name && email && password && company && phone) {
                    // In a real app, you would send this to a server
                    currentUser = {
                        name: name,
                        email: email,
                        company: company
                    };
                    
                    // Update UI for logged-in user
                    updateUserUI();
                    
                    // Close modal and show success message
                    signupModal.classList.remove('active');
                    showNotification('Account created successfully!');
                    
                    // Reset form
                    this.reset();
                }
            });
            
            // Logout functionality
            logoutBtn.addEventListener('click', function(e) {
                e.preventDefault();
                currentUser = null;
                updateUserUI();
                showNotification('You have been logged out.');
                accountDropdown.classList.remove('active');
            });
        }

        // Update selected category
        function updateSelectedCategory(category) {
            selectedCategoryValue = category;
            
            // Find category name
            let categoryName = 'All Categories';
            if (category !== 'all') {
                const categoryOption = Array.from(categoryOptions).find(opt => 
                    opt.getAttribute('data-category') === category
                );
                if (categoryOption) {
                    categoryName = categoryOption.querySelector('span').textContent;
                }
            }
            
            // Update search category text
            selectedCategory.textContent = categoryName;
            
            // Update dropdown selection
            categoryOptions.forEach(opt => {
                opt.classList.remove('active');
                if (opt.getAttribute('data-category') === category) {
                    opt.classList.add('active');
                }
            });
        }

        // Filter categories based on search term
        function filterCategories(searchTerm) {
            const categoryCards = document.querySelectorAll('.category-card');
            
            categoryCards.forEach(card => {
                const categoryName = card.querySelector('.category-name').textContent.toLowerCase();
                const categoryDescription = card.querySelector('.category-description').textContent.toLowerCase();
                
                if (searchTerm === '' || 
                    categoryName.includes(searchTerm) || 
                    categoryDescription.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        // Update UI for logged-in user
        function updateUserUI() {
            const userAvatar = document.getElementById('userAvatar');
            const userName = document.getElementById('userName');
            const userEmail = document.getElementById('userEmail');
            
            if (currentUser) {
                // Update user info in dropdown
                userAvatar.textContent = currentUser.name.substring(0, 2).toUpperCase();
                userName.textContent = currentUser.name;
                userEmail.textContent = currentUser.email;
                
                // Update auth links
                document.querySelector('.auth-links').innerHTML = `
                    <a href="#" id="logoutHeaderBtn"><i class="fas fa-sign-out-alt"></i> Logout</a>
                `;
                
                // Add event listener for logout button in header
                document.getElementById('logoutHeaderBtn').addEventListener('click', function(e) {
                    e.preventDefault();
                    currentUser = null;
                    updateUserUI();
                    showNotification('You have been logged out.');
                });
            } else {
                // Reset to default state
                userAvatar.textContent = 'JD';
                userName.textContent = 'John Doe';
                userEmail.textContent = 'john.doe@example.com';
                
                // Reset auth links
                document.querySelector('.auth-links').innerHTML = `
                    <a href="#" id="signInBtn"><i class="fas fa-sign-in-alt"></i> Sign In</a>
                    <a href="#" id="joinFreeBtn"><i class="fas fa-user-plus"></i> Join Free</a>
                `;
                
                // Re-add event listeners for auth buttons
                document.getElementById('signInBtn').addEventListener('click', function(e) {
                    e.preventDefault();
                    loginModal.classList.add('active');
                });
                
                document.getElementById('joinFreeBtn').addEventListener('click', function(e) {
                    e.preventDefault();
                    signupModal.classList.add('active');
                });
            }
        }

        // Show notification
        function showNotification(message) {
            // Remove existing notification if any
            const existingNotification = document.querySelector('.notification');
            if (existingNotification) {
                existingNotification.remove();
            }
            
            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            `;
            
            document.body.appendChild(notification);
            
            // Remove notification after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }, 3000);
        }