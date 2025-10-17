// Scrollable page management
class ScrollableProposal {
    constructor() {
        this.isHeroLocked = true;
        this.init();
    }

    init() {
        // Add smooth scroll behavior
        document.documentElement.style.scrollBehavior = 'smooth';
        
        // Add touch feedback for mobile
        this.addTouchFeedback();
        
        // Preload images for better performance
        this.preloadImages();
        
        // Initialize scroll animations
        this.initScrollAnimations();
        
        // Initialize hero page lock
        this.initHeroLock();
        
        // Initialize answer input
        this.initAnswerInput();
    }
    
    // Lock the hero page to prevent scrolling past it
    initHeroLock() {
        let isScrolling = false;
        
        window.addEventListener('wheel', (e) => {
            if (this.isHeroLocked && window.scrollY < 100) {
                e.preventDefault();
                return false;
            }
        }, { passive: false });
        
        // Prevent touch scrolling on hero section
        window.addEventListener('touchmove', (e) => {
            if (this.isHeroLocked && window.scrollY < 100) {
                e.preventDefault();
                return false;
            }
        }, { passive: false });
        
        // Prevent keyboard scrolling on hero section
        window.addEventListener('keydown', (e) => {
            if (this.isHeroLocked && window.scrollY < 100) {
                const scrollKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'End', 'Home', ' '];
                if (scrollKeys.includes(e.key)) {
                    e.preventDefault();
                    return false;
                }
            }
        });
    }
    
    // Initialize answer input functionality
    initAnswerInput() {
        // Add Enter key support for answer submission
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const answerInput = document.getElementById('answer-input');
                if (answerInput && document.activeElement === answerInput) {
                    e.preventDefault();
                    this.checkAnswer();
                }
            }
        });
    }

    // Scroll to main content and unlock scrolling
    scrollToContent() {
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            // Unlock the hero page
            this.isHeroLocked = false;
            
            // Scroll to main content
            mainContent.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Initialize scroll animations
    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe story cards for animation
        const storyCards = document.querySelectorAll('.story-card');
        storyCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }

    
    // Check answer for the question section
    checkAnswer(pageNumber) {
        const answerInput = document.getElementById(`answer-input-${pageNumber}`);
        const feedback = document.getElementById(`feedback-${pageNumber}`);
        const mysteryImage = document.getElementById(`mystery-image-${pageNumber}`);
        const photoOverlay = document.getElementById(`photo-overlay-${pageNumber}`);
        const nextPageSection = document.getElementById(`next-page-${pageNumber}`);
        
        if (!answerInput || !feedback) return;
        
        const userAnswer = answerInput.value.trim().toLowerCase();
        
        // Define correct answers for each page - EXACT MATCH REQUIRED
        const correctAnswersMap = {
            1: ['blumenwerkstatt rudolf haefliger ag'],
            2: ['harder kulm'],
            3: ['lauterbrunnen'],
            4: ['marry me']
        };
        
        const correctAnswers = correctAnswersMap[pageNumber] || [];
        
        // For all pages, require EXACT match only
        let isCorrect = false;
        isCorrect = correctAnswers.includes(userAnswer);
        
        // Clear previous feedback
        feedback.innerHTML = '';
        
        if (isCorrect) {
            // Success messages for each page - Tangled themed
            const successMessages = {
                1: "我再不去看那些玫瑰。因為我明白，我的玫瑰確實是世界上獨一無二的。",
                2: "你可能只是這個世界上的一個人，但對某個人來說，你就是全世界",
                3: "勇敢踏出舒適圈去冒險，你將發現所有的收穫都是值得的",
                4: "✨ 完美！今晚我們就去這裡！準備好迎接驚喜了嗎？ 💕"
            };
            
            // Reveal the photo
            if (mysteryImage) {
                mysteryImage.classList.add('revealed');
            }
            if (photoOverlay) {
                photoOverlay.classList.add('hidden');
            }
            
            // Special handling for page 4 (proposal page)
            if (pageNumber === 4) {
                // Directly replace riddle with restaurant reveal (no success message)
                setTimeout(() => {
                    // Replace the riddle with restaurant reveal
                    const hintsSection = document.querySelector('#final-page .hints-section');
                    if (hintsSection) {
                        hintsSection.innerHTML = `
                            <div class="restaurant-reveal-final">
                                <p class="restaurant-message">💍 食飯慶祝 💍</p>
                                <h3 class="restaurant-name-final">1910 Gourmet by Hausers</h3>
                            </div>
                        `;
                    }
                    
                    // Hide answer input section
                    const answerSection = document.querySelector('#final-page .answer-section');
                    if (answerSection) {
                        answerSection.style.display = 'none';
                    }
                }, 500);
            } else {
                // Show success message for other pages
                feedback.innerHTML = `
                    <div class="feedback-message feedback-correct">
                        ${successMessages[pageNumber]}
                    </div>
                `;
            }
            
            // Trigger special animations for specific pages
            if (pageNumber === 1) {
                console.log('Page 1 correct answer - triggering Little Prince animation');
                setTimeout(() => {
                    this.createLittlePrinceAnimation();
                }, 500);
            } else if (pageNumber === 2) {
                console.log('Page 2 correct answer - triggering Toy Story animation');
                setTimeout(() => {
                    this.createToyStoryAnimation();
                }, 500);
            } else if (pageNumber === 3) {
                console.log('Page 3 correct answer - triggering Tangled lantern animation');
                setTimeout(() => {
                    this.createTangledAnimation();
                }, 500);
            }
            
            // Show the scroll instruction and enable scrolling
            if (nextPageSection) {
                setTimeout(() => {
                    nextPageSection.style.display = 'block';
                    // Enable scrolling to next section
                    this.enableScrollToNextPage(pageNumber);
                }, 1000);
            }
            
        } else {
            // Error messages for each page
            const errorMessages = {
                1: "再諗諗呢🤔",
                2: "再諗諗呢🤔",
                3: "再諗諗呢🤔",
                4: "再諗諗呢🤔"
            };
            
            // Incorrect answer
            feedback.innerHTML = `
                <div class="feedback-message feedback-incorrect">
                    ${errorMessages[pageNumber]}
                </div>
            `;
            
            // Clear input for retry
            answerInput.value = '';
            answerInput.focus();
        }
    }
    
    // Enable scrolling to next page after correct answer
    enableScrollToNextPage(currentPageNumber) {
        // Remove the scroll lock for this specific transition
        const nextPageNumber = currentPageNumber + 1;
        
        if (nextPageNumber === 2 || nextPageNumber === 3) {
            // Enable scroll to next question page
            const nextPage = document.getElementById(`question-page-${nextPageNumber}`);
            if (nextPage) {
                nextPage.style.display = 'block';
            }
        } else if (nextPageNumber === 4) {
            // Show final restaurant page (looks like another question)
            const finalPage = document.getElementById('final-page');
            if (finalPage) {
                finalPage.style.display = 'block';
                console.log('Showing final restaurant page');
            }
        } else if (nextPageNumber === 5) {
            // Journey complete!
            console.log('All challenges completed! 🎉');
        }
    }
    
    // Enable scrolling to the next section
    enableNextSection() {
        // Add visual indication that scrolling is now available
        const questionSection = document.querySelector('.question-section');
        if (questionSection) {
            questionSection.style.borderBottom = '3px solid rgba(102, 126, 234, 0.5)';
        }
    }

    // Trigger celebration animation
    triggerCelebration() {
        // Create floating hearts
        setTimeout(() => {
            this.createFloatingHearts();
        }, 500);

        // Vibrate phone if supported
        if (navigator.vibrate) {
            navigator.vibrate([200, 100, 200, 100, 200]);
        }
    }

    // Create floating hearts animation
    createFloatingHearts() {
        const container = document.querySelector('#yes-response .story-container');
        if (!container) return;

        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '💖';
                heart.style.position = 'absolute';
                heart.style.fontSize = '2rem';
                heart.style.pointerEvents = 'none';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.top = '100%';
                heart.style.zIndex = '1000';
                heart.style.animation = 'floatUp 3s ease-out forwards';
                
                container.appendChild(heart);

                // Remove heart after animation
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 3000);
            }, i * 200);
        }
    }

    // Create Little Prince themed animation for page 1
    createLittlePrinceAnimation() {
        console.log('Starting Little Prince flower and fog animation');
        
        // Create full-screen animation container
        const animationContainer = document.createElement('div');
        animationContainer.style.position = 'fixed';
        animationContainer.style.top = '0';
        animationContainer.style.left = '0';
        animationContainer.style.width = '100vw';
        animationContainer.style.height = '100vh';
        animationContainer.style.pointerEvents = 'none';
        animationContainer.style.zIndex = '999';
        animationContainer.style.overflow = 'hidden';
        
        document.body.appendChild(animationContainer);

        // The Little Prince story elements using emojis (Disney style)
        const elements = ['🤴', '🌹', '⭐', '🌟', '💫', '🦊', '🦊'];
        
        // Create fog/cloud overlay using emojis
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const fog = document.createElement('div');
                fog.innerHTML = '☁️';
                fog.style.position = 'absolute';
                fog.style.fontSize = '8rem';
                fog.style.pointerEvents = 'none';
                fog.style.left = (Math.random() * 100) + '%';
                fog.style.top = (Math.random() * 100) + '%';
                fog.style.opacity = '0.2';
                fog.style.zIndex = '1000';
                fog.style.animation = 'fogDrift 10s ease-in-out infinite';
                fog.style.animationDelay = Math.random() * 2 + 's';
                fog.style.filter = 'blur(4px)';
                
                animationContainer.appendChild(fog);
            }, i * 200);
        }
        
        // Create floating Little Prince elements
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const element = document.createElement('div');
                element.innerHTML = elements[Math.floor(Math.random() * elements.length)];
                element.style.position = 'absolute';
                element.style.fontSize = '3rem';
                element.style.pointerEvents = 'none';
                element.style.left = Math.random() * 100 + '%';
                element.style.top = Math.random() * 100 + '%';
                element.style.zIndex = '1001';
                element.style.opacity = '0.8';
                element.style.animation = 'littlePrinceFloat 6s ease-in-out infinite';
                element.style.animationDelay = Math.random() * 2 + 's';
                
                animationContainer.appendChild(element);
                console.log('Added floating element:', element.innerHTML);
            }, i * 100);
        }

        // Add special central rose bloom animation
        setTimeout(() => {
            const rose = document.createElement('div');
            rose.innerHTML = '🌹';
            rose.style.position = 'absolute';
            rose.style.fontSize = '6rem';
            rose.style.pointerEvents = 'none';
            rose.style.left = '50%';
            rose.style.top = '50%';
            rose.style.transform = 'translate(-50%, -50%)';
            rose.style.zIndex = '1002';
            rose.style.animation = 'roseBloom 4s ease-out forwards';
            
            animationContainer.appendChild(rose);
            console.log('Added central rose');
        }, 800);

        // Remove the entire animation container after 8 seconds
        setTimeout(() => {
            if (animationContainer.parentNode) {
                animationContainer.parentNode.removeChild(animationContainer);
            }
        }, 8000);
    }

    // Create Toy Story themed animation for page 2
    createToyStoryAnimation() {
        console.log('Starting Toy Story animation');
        
        // Create full-screen animation container
        const animationContainer = document.createElement('div');
        animationContainer.style.position = 'fixed';
        animationContainer.style.top = '0';
        animationContainer.style.left = '0';
        animationContainer.style.width = '100vw';
        animationContainer.style.height = '100vh';
        animationContainer.style.pointerEvents = 'none';
        animationContainer.style.zIndex = '999';
        animationContainer.style.overflow = 'hidden';
        animationContainer.style.background = 'linear-gradient(to bottom, rgba(135, 206, 250, 0.3) 0%, rgba(255, 255, 224, 0.2) 100%)';
        
        document.body.appendChild(animationContainer);

        // Toy Story themed elements - Woody and Buzz Lightyear focused
        const elements = ['🤠', '🤠', '🤠', '🚀', '🚀', '🚀', '🦖', '🦖', '⭐', '⭐', '☁️', '🎈', '🧸', '🎯'];
        
        // Create floating toys
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const element = document.createElement('div');
                element.innerHTML = elements[Math.floor(Math.random() * elements.length)];
                element.style.position = 'absolute';
                element.style.fontSize = '3rem';
                element.style.pointerEvents = 'none';
                element.style.left = Math.random() * 100 + '%';
                element.style.top = Math.random() * 100 + '%';
                element.style.zIndex = '1001';
                element.style.opacity = '0';
                element.style.animation = 'toyFloat 6s ease-in-out infinite';
                element.style.animationDelay = Math.random() * 2 + 's';
                element.style.filter = 'drop-shadow(0 3px 6px rgba(0, 0, 0, 0.3))';
                
                animationContainer.appendChild(element);
                console.log('Added floating toy');
            }, i * 80);
        }

        // Add Woody (cowboy) at the bottom left
        setTimeout(() => {
            const woody = document.createElement('div');
            woody.innerHTML = '🤠';
            woody.style.position = 'absolute';
            woody.style.fontSize = '5rem';
            woody.style.pointerEvents = 'none';
            woody.style.left = '15%';
            woody.style.bottom = '10%';
            woody.style.zIndex = '1003';
            woody.style.opacity = '0';
            woody.style.animation = 'characterBounce 3s ease-out forwards';
            woody.style.filter = 'drop-shadow(0 5px 10px rgba(0, 0, 0, 0.4))';
            
            animationContainer.appendChild(woody);
            console.log('Added Woody');
        }, 500);
        
        // Add Buzz Lightyear (rocket/astronaut) at the bottom right
        setTimeout(() => {
            const buzz = document.createElement('div');
            buzz.innerHTML = '🚀';
            buzz.style.position = 'absolute';
            buzz.style.fontSize = '5rem';
            buzz.style.pointerEvents = 'none';
            buzz.style.right = '15%';
            buzz.style.bottom = '10%';
            buzz.style.zIndex = '1003';
            buzz.style.opacity = '0';
            buzz.style.animation = 'buzzFly 3s ease-out forwards';
            buzz.style.filter = 'drop-shadow(0 5px 10px rgba(0, 0, 0, 0.4))';
            
            animationContainer.appendChild(buzz);
            console.log('Added Buzz Lightyear');
        }, 800);
        
        // Add "To Infinity and Beyond" stars
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const star = document.createElement('div');
                star.innerHTML = '⭐';
                star.style.position = 'absolute';
                star.style.fontSize = '2rem';
                star.style.pointerEvents = 'none';
                star.style.left = Math.random() * 100 + '%';
                star.style.top = Math.random() * 50 + '%';
                star.style.zIndex = '1000';
                star.style.opacity = '0';
                star.style.animation = 'starTwinkle 4s ease-in-out infinite';
                star.style.animationDelay = Math.random() * 2 + 's';
                
                animationContainer.appendChild(star);
            }, i * 150);
        }

        // Remove the entire animation container after 10 seconds
        setTimeout(() => {
            if (animationContainer.parentNode) {
                animationContainer.parentNode.removeChild(animationContainer);
            }
        }, 10000);
    }

    // Create Tangled themed animation for page 3
    createTangledAnimation() {
        console.log('Starting Tangled lantern animation');
        
        // Create full-screen animation container
        const animationContainer = document.createElement('div');
        animationContainer.style.position = 'fixed';
        animationContainer.style.top = '0';
        animationContainer.style.left = '0';
        animationContainer.style.width = '100vw';
        animationContainer.style.height = '100vh';
        animationContainer.style.pointerEvents = 'none';
        animationContainer.style.zIndex = '999';
        animationContainer.style.overflow = 'hidden';
        animationContainer.style.background = 'linear-gradient(to bottom, rgba(25, 25, 112, 0.3) 0%, rgba(72, 61, 139, 0.2) 100%)';
        
        document.body.appendChild(animationContainer);

        // Tangled themed elements - Rapunzel, Flynn, boat, lanterns, tower
        const elements = ['🏮', '🏮', '🏮', '🏮', '🏮', '🏮', '👸', '🤴', '🚣', '🏰', '💜', '✨'];
        
        // Create floating lanterns rising up
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                const element = document.createElement('div');
                element.innerHTML = elements[Math.floor(Math.random() * elements.length)];
                element.style.position = 'absolute';
                element.style.fontSize = '3rem';
                element.style.pointerEvents = 'none';
                element.style.left = Math.random() * 100 + '%';
                element.style.top = '110%'; // Start below screen
                element.style.zIndex = '1001';
                element.style.opacity = '0';
                element.style.animation = 'lanternRise 8s ease-out forwards';
                element.style.animationDelay = Math.random() * 2 + 's';
                element.style.filter = 'drop-shadow(0 0 10px rgba(255, 200, 100, 0.8))';
                
                animationContainer.appendChild(element);
                console.log('Added floating lantern');
            }, i * 100);
        }

        // Add boat with Rapunzel and Flynn at the bottom
        setTimeout(() => {
            const boat = document.createElement('div');
            boat.innerHTML = '🚣 👸🤴';
            boat.style.position = 'absolute';
            boat.style.fontSize = '3rem';
            boat.style.pointerEvents = 'none';
            boat.style.left = '50%';
            boat.style.bottom = '10%';
            boat.style.transform = 'translateX(-50%)';
            boat.style.zIndex = '1003';
            boat.style.opacity = '0';
            boat.style.animation = 'boatFloat 3s ease-out forwards';
            boat.style.filter = 'drop-shadow(0 5px 10px rgba(0, 0, 0, 0.3))';
            
            animationContainer.appendChild(boat);
            console.log('Added boat with Rapunzel and Flynn');
        }, 500);
        
        // Add tower/fortress in the background
        setTimeout(() => {
            const tower = document.createElement('div');
            tower.innerHTML = '🏰';
            tower.style.position = 'absolute';
            tower.style.fontSize = '5rem';
            tower.style.pointerEvents = 'none';
            tower.style.right = '10%';
            tower.style.top = '15%';
            tower.style.zIndex = '1000';
            tower.style.opacity = '0';
            tower.style.animation = 'towerFadeIn 2s ease-out forwards';
            tower.style.filter = 'drop-shadow(0 0 15px rgba(138, 43, 226, 0.5))';
            
            animationContainer.appendChild(tower);
            console.log('Added tower/fortress');
        }, 800);

        // Remove the entire animation container after 10 seconds
        setTimeout(() => {
            if (animationContainer.parentNode) {
                animationContainer.parentNode.removeChild(animationContainer);
            }
        }, 10000);
    }

    // Restart the story from beginning
    restartStory() {
        this.showPage('tourism-page');
        this.addPageTransition();
    }

    // Add touch feedback for better mobile experience
    addTouchFeedback() {
        const buttons = document.querySelectorAll('button, .destination-card');
        
        buttons.forEach(button => {
            button.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.95)';
            });
            
            button.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.style.transform = '';
                }, 100);
            });
        });
    }

    // Preload images for smoother experience
    preloadImages() {
        const imageUrls = [
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1518621012382-9872939b7ad2?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&h=400&fit=crop'
        ];

        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }
}

// Global functions for HTML onclick events
function scrollToContent() {
    scrollableProposal.scrollToContent();
}


function checkAnswer(pageNumber) {
    scrollableProposal.checkAnswer(pageNumber);
}


// Additional CSS for floating hearts animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-200px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes littlePrinceFloat {
        0%, 100% {
            transform: translateY(0px) translateX(0px) scale(1) rotate(0deg);
            opacity: 0.6;
        }
        25% {
            transform: translateY(-30px) translateX(20px) scale(1.1) rotate(90deg);
            opacity: 0.9;
        }
        50% {
            transform: translateY(-15px) translateX(-25px) scale(0.9) rotate(180deg);
            opacity: 0.7;
        }
        75% {
            transform: translateY(-40px) translateX(15px) scale(1.05) rotate(270deg);
            opacity: 0.8;
        }
    }
    
    @keyframes roseBloom {
        0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 0;
        }
        30% {
            transform: translate(-50%, -50%) scale(1.5) rotate(180deg);
            opacity: 1;
        }
        70% {
            transform: translate(-50%, -50%) scale(1.2) rotate(360deg);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(0.8) rotate(540deg);
            opacity: 0;
        }
    }
    
    @keyframes fogDrift {
        0%, 100% {
            transform: translateX(0px) translateY(0px);
            opacity: 0.2;
        }
        25% {
            transform: translateX(30px) translateY(-20px);
            opacity: 0.4;
        }
        50% {
            transform: translateX(-20px) translateY(15px);
            opacity: 0.3;
        }
        75% {
            transform: translateX(20px) translateY(-10px);
            opacity: 0.35;
        }
    }
    
    @keyframes lanternRise {
        0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.9;
        }
        50% {
            transform: translateY(-400px) translateX(30px) rotate(5deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-800px) translateX(-20px) rotate(-3deg);
            opacity: 0;
        }
    }
    
    @keyframes sunGlow {
        0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 0;
        }
        30% {
            transform: translate(-50%, -50%) scale(1.3) rotate(90deg);
            opacity: 1;
        }
        70% {
            transform: translate(-50%, -50%) scale(1.1) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(0.5) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes boatFloat {
        0% {
            transform: translateX(-50%) translateY(20px);
            opacity: 0;
        }
        50% {
            transform: translateX(-50%) translateY(-5px);
            opacity: 1;
        }
        100% {
            transform: translateX(-50%) translateY(0px);
            opacity: 1;
        }
    }
    
    @keyframes towerFadeIn {
        0% {
            transform: scale(0.8);
            opacity: 0;
        }
        100% {
            transform: scale(1);
            opacity: 0.7;
        }
    }
    
    @keyframes toyFloat {
        0%, 100% {
            transform: translateY(0) rotate(0deg) scale(1);
            opacity: 0.8;
        }
        25% {
            transform: translateY(-20px) rotate(10deg) scale(1.1);
            opacity: 1;
        }
        50% {
            transform: translateY(-10px) rotate(-10deg) scale(0.9);
            opacity: 0.9;
        }
        75% {
            transform: translateY(-15px) rotate(5deg) scale(1.05);
            opacity: 0.95;
        }
    }
    
    @keyframes characterBounce {
        0% {
            transform: translateY(100px) scale(0);
            opacity: 0;
        }
        50% {
            transform: translateY(-10px) scale(1.1);
            opacity: 1;
        }
        100% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
    }
    
    @keyframes buzzFly {
        0% {
            transform: translateY(100px) translateX(100px) rotate(45deg) scale(0);
            opacity: 0;
        }
        50% {
            transform: translateY(-20px) translateX(-10px) rotate(-5deg) scale(1.2);
            opacity: 1;
        }
        100% {
            transform: translateY(0) translateX(0) rotate(0deg) scale(1);
            opacity: 1;
        }
    }
    
    @keyframes starTwinkle {
        0%, 100% {
            transform: scale(0.8) rotate(0deg);
            opacity: 0.3;
        }
        50% {
            transform: scale(1.3) rotate(180deg);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize the scrollable proposal when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.scrollableProposal = new ScrollableProposal();
});

// Add some fun Easter eggs
document.addEventListener('keydown', function(e) {
    // Secret key combination for smooth scroll to story (Ctrl + S)
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        const storySection = document.querySelector('.story-content-section');
        if (storySection) {
            storySection.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Handle orientation changes on mobile
window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});
