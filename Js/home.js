   // Quote database
        const quotes = [
            {
                text: "The only way to do great work is to love what you do.",
                author: "Steve Jobs",
                category: "inspiration"
            },
            {
                text: "Life is what happens when you're busy making other plans.",
                author: "John Lennon",
                category: "wisdom"
            },
            {
                text: "In three words I can sum up everything I've learned about life: it goes on.",
                author: "Robert Frost",
                category: "wisdom"
            },
            {
                text: "The future belongs to those who believe in the beauty of their dreams.",
                author: "Eleanor Roosevelt",
                category: "inspiration"
            },
            {
                text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
                author: "Winston Churchill",
                category: "success"
            },
            {
                text: "The only thing necessary for the triumph of evil is for good men to do nothing.",
                author: "Edmund Burke",
                category: "wisdom"
            },
            {
                text: "You miss 100% of the shots you don't take.",
                author: "Wayne Gretzky",
                category: "success"
            },
            {
                text: "I have not failed. I've just found 10,000 ways that won't work.",
                author: "Thomas Edison",
                category: "success"
            },
            {
                text: "Life is too important to be taken seriously.",
                author: "Oscar Wilde",
                category: "humor"
            },
            {
                text: "The best way to predict the future is to invent it.",
                author: "Alan Kay",
                category: "success"
            },
            {
                text: "Do not take life too seriously. You will never get out of it alive.",
                author: "Elbert Hubbard",
                category: "humor"
            },
            {
                text: "The journey of a thousand miles begins with one step.",
                author: "Lao Tzu",
                category: "inspiration"
            },
            {
                text: "Be yourself; everyone else is already taken.",
                author: "Oscar Wilde",
                category: "inspiration"
            },
            {
                text: "So many books, so little time.",
                author: "Frank Zappa",
                category: "inspiration"
            },
            {
                text: "A room without books is like a body without a soul.",
                author: "Lao Tzu",
                category: "inspiration"
            },
            {
                text: "You only live once, but if you do it right, once is enough.",
                author: "Mae West",
                category: "inspiration"
            },
            {
                text: "If you tell the truth, you don't have to remember anything.",
                author: "Mark Twain",
                category: "inspiration"
            },
            {
                text: "To live is the rarest thing in the world. Most people exist, that is all.",
                author: " Oscar Wilde",
                category: "inspiration"
            },
        ];
  // DOM Elements
        const quoteText = document.getElementById('quoteText');
        const quoteAuthor = document.getElementById('quoteAuthor');
        const quoteCategory = document.getElementById('quoteCategory');
        const quoteCard = document.getElementById('quoteCard');
        const generateBtn = document.getElementById('generateBtn');
        const categoryBtns = document.querySelectorAll('.category-btn');
        const twitterShare = document.getElementById('twitterShare');
        const facebookShare = document.getElementById('facebookShare');
        const copyQuote = document.getElementById('copyQuote');
        const favoriteQuote = document.getElementById('favoriteQuote');
        const favoritesList = document.getElementById('favoritesList');
        const themeToggle = document.getElementById('themeToggle');

        // State
        let currentCategory = 'all';
        let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

        // Initialize
        displayRandomQuote();
        renderFavorites();

        // Event Listeners
        generateBtn.addEventListener('click', displayRandomQuote);
        
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                categoryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentCategory = btn.dataset.category;
                displayRandomQuote();
            });
        });
        
        twitterShare.addEventListener('click', shareOnTwitter);
        facebookShare.addEventListener('click', shareOnFacebook);
        copyQuote.addEventListener('click', copyToClipboard);
        favoriteQuote.addEventListener('click', addToFavorites);
        themeToggle.addEventListener('click', toggleTheme);

        // Functions
        function getRandomQuote() {
            let filteredQuotes = quotes;
            
            if (currentCategory !== 'all') {
                filteredQuotes = quotes.filter(quote => quote.category === currentCategory);
            }
            
            return filteredQuotes[Math.floor(Math.random() * filteredQuotes.length)];
        }

        function displayRandomQuote() {
            const quote = getRandomQuote();
            
            // Remove animation class if it exists
            quoteCard.classList.remove('fade-in');
            
            // Trigger reflow to restart animation
            void quoteCard.offsetWidth;
            
            // Apply animation class
            quoteCard.classList.add('fade-in');
            
            // Update quote content
            quoteText.textContent = quote.text;
            quoteAuthor.textContent = `— ${quote.author}`;
            quoteCategory.textContent = quote.category.charAt(0).toUpperCase() + quote.category.slice(1);
        }

        function shareOnTwitter() {
            const text = `${quoteText.textContent} ${quoteAuthor.textContent}`;
            const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
            window.open(url, '_blank');
        }

        function shareOnFacebook() {
            const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(quoteText.textContent)}`;
            window.open(url, '_blank');
        }

        function copyToClipboard() {
            const text = `${quoteText.textContent} ${quoteAuthor.textContent}`;
            navigator.clipboard.writeText(text)
                .then(() => {
                    const originalIcon = copyQuote.innerHTML;
                    copyQuote.innerHTML = '<i class="fas fa-check"></i>';
                    setTimeout(() => {
                        copyQuote.innerHTML = originalIcon;
                    }, 2000);
                });
        }

        function addToFavorites() {
            const currentQuote = {
                text: quoteText.textContent,
                author: quoteAuthor.textContent.replace('— ', ''),
                category: quoteCategory.textContent.toLowerCase()
            };
            
            // Check if quote is already in favorites
            const isDuplicate = favorites.some(fav => 
                fav.text === currentQuote.text && 
                fav.author === currentQuote.author
            );
            
            if (!isDuplicate) {
                favorites.push(currentQuote);
                localStorage.setItem('favorites', JSON.stringify(favorites));
                renderFavorites();
                
                // Visual feedback
                const originalIcon = favoriteQuote.innerHTML;
                favoriteQuote.innerHTML = '<i class="fas fa-heart" style="color: #ff6b6b;"></i>';
                favoriteQuote.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    favoriteQuote.innerHTML = originalIcon;
                    favoriteQuote.style.transform = '';
                }, 1000);
            }
        }

        function renderFavorites() {
            if (favorites.length === 0) {
                favoritesList.innerHTML = '<p>No favorite quotes yet. Click the heart icon to add some!</p>';
                return;
            }
            
            favoritesList.innerHTML = '';
            
            favorites.forEach((quote, index) => {
                const favoriteItem = document.createElement('div');
                favoriteItem.className = 'favorite-item';
                favoriteItem.innerHTML = `
                    <div class="text">
                        <div class="quote">${quote.text}</div>
                        <div class="author">— ${quote.author}</div>
                    </div>
                    <button class="remove-btn" data-index="${index}">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                
                favoritesList.appendChild(favoriteItem);
            });
            
            // Add event listeners to remove buttons
            document.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const index = parseInt(this.dataset.index);
                    favorites.splice(index, 1);
                    localStorage.setItem('favorites', JSON.stringify(favorites));
                    renderFavorites();
                });
            });
        }

        function toggleTheme() {
            document.body.classList.toggle('dark-mode');
            const icon = themeToggle.querySelector('i');
            
            if (document.body.classList.contains('dark-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        }