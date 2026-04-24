  // --- GLOBAL STATE ---
        let state = {
            isLoggedIn: false,
            userProfile: null
        };

        // --- NAVIGATION LOGIC ---
        function navigateTo(pageId) {
            // Hide all pages and menus
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.querySelectorAll('.mobile-menu').forEach(m => m.classList.remove('active'));
            
            // Show target page
            const target = document.getElementById(pageId);
            if(target) {
                target.classList.add('active');
                window.scrollTo(0,0);
            }
        }

        function goToPage(id) {
            navigateTo(id);
        }

        // Mobile Menu Toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const mobileMenu = document.querySelector('.mobile-menu');
        menuToggle.addEventListener('click', () => mobileMenu.classList.toggle('active'));
        
        // Click Outside to Close Menu
        document.addEventListener('click', e => {
            if (!menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.remove('active');
            }
        });

        // // Bind Navigation Links
        document.querySelectorAll('.nav-link').forEach(l => {
            l.addEventListener('click', ev => {
                ev.preventDefault();
                const p = l.dataset.page;
                navigateTo(p);
            });
        });

        // Bind Field Buttons
        document.querySelectorAll('[data-field]').forEach(b => {
            b.addEventListener('click', () => goToPage(`field-${b.dataset.field}`));
        });

        // Toggle Login/Signup Views
        document.getElementById('showSignup').addEventListener('click', e => { 
            e.preventDefault(); 
            document.getElementById('loginForm').parentElement.style.display='none'; 
            document.getElementById('signupForm').style.display='block'; 
        });
        document.getElementById('showLogin').addEventListener('click', e => { 
            e.preventDefault(); 
            document.getElementById('signupForm').style.display='none'; 
            document.getElementById('loginForm').parentElement.style.display='block'; 
        });

        // --- THEME TOGGLE ---
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');
        const body = document.body;
        const currentTheme = localStorage.getItem('theme') || 'light';

        if (currentTheme === 'dark') {
            body.classList.add('dark-mode');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }

        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            if (body.classList.contains('dark-mode')) {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('theme', 'dark');
            } else {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('theme', 'light');
            }
        });

        // --- CAROUSEL INITIALIZATION ---
        $(document).ready(function() {
            // Explore Fields Carousel
            $('.fields-carousel').owlCarousel({
                loop: true, margin: 20, nav: false, dots: true,
                autoplay: true, autoplayTimeout: 5000, autoplayHoverPause: true,
                responsive: { 0: { items: 1 }, 768: { items: 2 }, 1024: { items: 3 } }
            });

            // Steps Carousel
            $('.steps-carousel').owlCarousel({
                loop: true, margin: 20, nav: false, dots: true,
                autoplay: true, autoplayTimeout: 5000, autoplayHoverPause: true,
                responsive: { 0: { items: 1 }, 768: { items: 2 }, 1024: { items: 4 } }
            });
        });

        // --- LOGIN & PROFILE LOGIC ---
        function handleLogin(e) {
            e.preventDefault();
            state.isLoggedIn = false;
            // If no profile, go to onboarding, else dashboard
            if (!state.userProfile) {
                navigateTo('onboarding');
            } else {
                navigateTo('profile');
            }
        }

        function saveProfile(e) {
            e.preventDefault();
            state.userProfile = {
                name: document.getElementById('p_name').value || "Candidate",
                country: document.getElementById('p_country').value,
                city: document.getElementById('p_city').value,
                uni: document.getElementById('p_uni').value,
                field: document.getElementById('p_field').value,
                edu: document.getElementById('p_edu').value,
                year: document.getElementById('p_year').value
            };
            populateDashboard();
            navigateTo('profile');
        }

        function populateDashboard() {
            if (!state.userProfile) return;
            const p = state.userProfile;
            document.getElementById('welcomeName').textContent = `Welcome, ${p.name}`;
            document.getElementById('d_field').textContent = p.field.toUpperCase();
            document.getElementById('d_uni').textContent = p.uni;
            document.getElementById('d_country').textContent = p.country;
            document.getElementById('d_year').textContent = p.year;

            const resourceMap = {
                cs: "Practice LeetCode patterns and System Design basics.",
                medicine: "Review medical ethics and standard MMI questions.",
                business: "Focus on SWOT analysis and leadership scenarios.",
                law: "Prepare for logical reasoning and case analysis.",
                engineering: "Brush up on technical fundamentals and project details.",
                arts: "Prepare to discuss your portfolio and creative process."
            };
            document.getElementById('resourceText').textContent = resourceMap[p.field] || "General interview prep guides.";
        }

        // --- COUNTER ANIMATION ---
        function animateCounters() {
            document.querySelectorAll('.counter').forEach(c => {
                const target = +c.dataset.target;
                const inc = target/100;
                let cur = 0;
                const timer = setInterval(() => {
                    cur += inc;
                    c.textContent = Math.ceil(cur).toLocaleString();
                    if (cur >= target) { 
                        c.textContent = target.toLocaleString() + (c.parentElement.textContent.includes('%')?'%':'+'); 
                        clearInterval(timer); 
                    }
                }, 20);
            });
        }
        if (document.querySelector('#home.active')) animateCounters();
        // Re-trigger animation when home becomes active
        document.getElementById('home').addEventListener('transitionend', function(){
           if(this.classList.contains('active')) animateCounters();
        });

        // --- BOOKING WIZARD LOGIC ---
        let currentStep = 1;
        function updateSteps() {
            document.querySelectorAll('.step-item').forEach((s,i)=>s.classList.toggle('active',i+1<=currentStep));
            document.querySelectorAll('.step-content').forEach((c,i)=>c.classList.toggle('active',i+1===currentStep));
        }
        function nextStep(n){ currentStep=n; updateSteps(); }
        function prevStep(n){ currentStep=n; updateSteps(); }

        // Interview University Search
        const unis = ['MIT','Stanford','Oxford','LUMS','NUST','Harvard','Cambridge','Toronto'];
        document.getElementById('uniSearch').addEventListener('input', e=>{
            const q = e.target.value.toLowerCase();
            const list = document.getElementById('uniList'); list.innerHTML='';
            unis.filter(u=>u.toLowerCase().includes(q)).forEach(u=>{
                const d=document.createElement('div'); d.textContent=u; 
                d.style.padding='.75rem'; d.style.borderBottom='1px solid #f1f5f9'; d.style.cursor='pointer';
                d.onclick=()=>{ document.getElementById('summaryUni').textContent=u; nextStep(3); };
                list.appendChild(d);
            });
        });

        // Rating Stars Logic
        document.querySelectorAll('#ratingStars .star').forEach(s => {
            s.addEventListener('click', () => { 
                const v = s.dataset.value; 
                document.querySelectorAll('#ratingStars .star').forEach((st,i) => st.classList.toggle('active', i < v)); 
            }); 
        });

      
       // --- CHATBOT LOGIC (MANUAL AI - NO API REQUIRED) ---
        const chatbotIcon = document.getElementById('chatbotIcon');
        const chatbotWindow = document.getElementById('chatbotWindow');
        const chatbotClose = document.getElementById('chatbotClose');
        const chatbotMessages = document.getElementById('chatbotMessages');
        const chatbotInput = document.getElementById('chatbotInput');
        const chatbotSend = document.getElementById('chatbotSend');

        function toggleChatbot() { chatbotWindow.classList.toggle('active'); }
        chatbotIcon.addEventListener('click', toggleChatbot);
        chatbotClose.addEventListener('click', toggleChatbot);

        function addMessage(text, isUser = false) {
            const div = document.createElement('div');
            div.className = `chat-message ${isUser ? 'user' : 'bot'}`;
            const formattedText = text.replace(/\n/g, '<br>');
            div.innerHTML = `<div class="avatar-chat">${isUser ? 'You' : 'AI'}</div><div class="chat-bubble">${formattedText}</div>`;
            chatbotMessages.appendChild(div);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function showTypingIndicator() {
            const typing = document.createElement('div');
            typing.className = 'chat-message bot typing-indicator-msg';
            typing.innerHTML = `<div class="avatar-chat">AI</div><div class="chat-bubble"><div class="typing-indicator"><span></span><span></span><span></span></div></div>`;
            chatbotMessages.appendChild(typing);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
            return typing;
        }

        // --- MANUAL RESPONSE LOGIC ---
        function getManualResponse(userMessage) {
            const msg = userMessage.toLowerCase();
            
            if (msg.includes("hello") || msg.includes("hi")) {
                return "Hello! Welcome to InterviewWeb. How can I help you with your university prep today?";
            }
            if (msg.includes("mit") || msg.includes("stanford") || msg.includes("harvard")) {
                return "Top US universities like MIT and Stanford focus heavily on your personal statement and technical projects. Would you like to schedule a mock interview with an alumni?";
            }
            if (msg.includes("oxford") || msg.includes("cambridge") || msg.includes("uk")) {
                return "For UK universities, your academic record and subject-specific knowledge are key. We have specialists for Oxford and Cambridge interviews!";
            }
            if (msg.includes("lums") || msg.includes("nust") || msg.includes("pakistan")) {
                return "LUMS and NUST interviews often focus on leadership and your interest in the major. We have a dedicated track for Pakistani university admissions.";
            }
            if (msg.includes("price") || msg.includes("cost") || msg.includes("fee")) {
                return "Our mock interview sessions start from $20. You can view all pricing details on the 'Pricing' page.";
            }
            if (msg.includes("book") || msg.includes("schedule") || msg.includes("interview")) {
                return "You can book an interview by clicking the 'Book Now' button in the navigation bar. It only takes 2 minutes!";
            }
            if (msg.includes("thank")) {
                return "You're very welcome! Let me know if there's anything else I can help with.";
            }

            // Default fallback response
            return "That's a great question! For specific admission advice regarding " + userMessage + ", I recommend booking a session with one of our expert consultants.";
        }

        async function sendMessage() {
            const text = chatbotInput.value.trim();
            if (!text) return;

            // 1. Show User Message
            addMessage(text, true);
            chatbotInput.value = '';
            
            // 2. Show Typing Indicator
            const typing = showTypingIndicator();

            // 3. Artificial Delay (Simulates "thinking")
            setTimeout(() => {
                typing.remove();
                const aiResponse = getManualResponse(text);
                addMessage(aiResponse, false);
            }, 1000);
        }

        chatbotSend.addEventListener('click', sendMessage);
        chatbotInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
        // --- SCROLL TO TOP ---
        const scrollToTopBtn = document.getElementById('scroll-to-top');
        window.addEventListener('scroll', () => {
            scrollToTopBtn.classList.toggle('visible', window.pageYOffset > 300);
        });
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Init
        updateSteps();