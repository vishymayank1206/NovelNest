// This application is configured to run 100% in the browser using mock data.
// It features an advanced, spacious dark-mode UI with embedded CSS.

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
    Search, BookOpen, Star, ThumbsUp, ThumbsDown, AlertTriangle, User, TrendingUp, Filter, SortAsc, 
    Calendar, Hash, Globe, BarChart, Bookmark, List, Clock, ChevronRight, Share2, CornerDownRight, Zap, LogOut, Mail
} from 'lucide-react';

// --- MOCK DATA FOR ERROR-FREE DEMO ---
const initialMockReview = [
    { id: 'R-001', bookId: 'ISBN-01', userId: 'Reviewer-101', rating: 4.8, reviewText: 'A groundbreaking piece of survival fiction. The science is flawless!', helpfulCount: 25, unhelpfulCount: 2, createdAt: new Date().toISOString() }
];

// --- MOCK BOOK METADATA (WITH ENHANCED DATA) ---
const mockBooks = [
  { id: 'ISBN-01', title: 'The Martian', author: 'Andy Weir', summary: 'Survival is his only option. Failure is not.', cover: 'bg-indigo-700', genre: 'Sci-Fi', publisher: 'Crown', year: 2011, isbn: '978-0553418026', pages: 384, readingStatus: 0.75, authorBio: 'Andy Weir is an American novelist whose debut novel, The Martian, was adapted into a major motion picture.' },
  { id: 'ISBN-02', title: 'Dune', author: 'Frank Herbert', summary: 'Fear is the mind-killer. The spice must flow.', cover: 'bg-green-700', genre: 'Sci-Fi/Fantasy', publisher: 'Chilton Books', year: 1965, isbn: '978-0441172719', pages: 412, readingStatus: 0.20, authorBio: 'Frank Herbert was an American science fiction author best known for the Dune series.' },
  { id: 'ISBN-03', title: 'Project Hail Mary', author: 'Andy Weir', summary: 'A lone survivor awakens to save humanity—if only he could remember how.', cover: 'bg-sky-700', genre: 'Sci-Fi', publisher: 'Ballantine Books', year: 2021, isbn: '978-0593135204', pages: 480, readingStatus: 0.00, authorBio: 'Andy Weir is an American novelist whose debut novel, The Martian, was adapted into a major motion picture.' },
  { id: 'ISBN-04', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', summary: 'The enduring tragic romance of the Jazz Age.', cover: 'bg-yellow-700', genre: 'Classic', publisher: 'Scribner', year: 1925, isbn: '978-0743273565', pages: 180, readingStatus: 1.00, authorBio: 'F. Scott Fitzgerald was an American novelist, essayist, and short story writer.' },
  { id: 'ISBN-05', title: 'Where the Crawdads Sing', author: 'Delia Owens', summary: 'A haunting coming-of-age story and a stunning mystery.', cover: 'bg-red-700', genre: 'Literary Fiction', publisher: 'G.P. Putnam\'s Sons', year: 2018, isbn: '978-0735219106', pages: 368, readingStatus: 0.50, authorBio: 'Delia Owens is an American author, zoologist, and conservationist.' },
];

// --- EMBEDDED ADVANCED CSS STYLES (Guaranteed to work) ---
const customStyles = `
/* GLOBAL RESETS AND FONT */
body {
    font-family: 'Inter', sans-serif;
    background-color: #1a1a2e; 
    color: #e0e0e0;
    margin: 0;
    padding: 0;
    transition: background-color 0.3s, color 0.3s;
    font-size: 16px;
    line-height: 1.7; /* Further Increased line height for spaciousness */
}

/* CUSTOM COLORS */
.bg-dark-primary { background-color: #1a1a2e; }
.bg-dark-card { background-color: #2c2c4b; }
.text-light-text { color: #e0eeef; }
.text-dark-text { color: #1a1a2e; }
.bg-indigo-700 { background-color: #3b3090; }
.bg-yellow-500 { background-color: #fdd835; }
.hover-bg-yellow-600:hover { background-color: #fbc02d; }
.border-yellow-500 { border-color: #fdd835; }
.text-red-500 { color: #ef4444; }
.text-green-500 { color: #10b981; }

/* LAYOUT AND STRUCTURE - Maximized UI Width */
.min-h-screen { min-height: 100vh; }
.max-w-7xl { max-width: 1700px; /* Max Width for Massive Desktop UI */ }
.mx-auto { margin-left: auto; margin-right: auto; }
.p-4 { padding: 1rem; }
.sm-p-6 { padding: 1.5rem; }
.lg-p-8 { padding: 3.5rem; } 
.flex { display: flex; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.justify-center { justify-content: center; }
.space-y-6 > * { margin-top: 2rem; }
.lg-grid-cols-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.lg-gap-8 { gap: 3rem; }
.lg-w-1-4 { width: 25%; }
.lg-w-3-4 { width: 75%; }
.flex-shrink-0 { flex-shrink: 0; }

/* HEADER */
header {
    background-color: #1f2735;
    border-bottom: 2px solid #5a5a8a;
}
.shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }
.text-yellow-300 { color: #fcd34d; }

/* CARDS AND INTERACTION */
.rounded-xl { border-radius: 0.75rem; }
.shadow-lg { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2); }
.border { border: 1px solid #3a3a5e; }
.border-t-8 { border-top-width: 8px; }
.border-t-4 { border-top-width: 4px; }
.hover-scale:hover { transform: scale(1.01); }
.transition { transition: all 0.2s ease-in-out; }
.review-card { background-color: #2c2c4b; border: 1px solid #3a3a5e; }

/* INPUTS and SELECTS */
input, textarea, select {
    background-color: #1a1a2e;
    color: #e0e0e0;
    border: 1px solid #5a5a8a;
    border-radius: 0.5rem;
    padding: 0.8rem;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3);
    transition: border-color 0.2s;
    font-size: 1rem;
}
input:focus, textarea:focus, select:focus {
    border-color: #fdd835;
    outline: none;
}
textarea { resize: none; }

/* BUTTONS */
button { cursor: pointer; }
.bg-indigo-600 { background-color: #4f46e5; }
.hover-bg-indigo-700:hover { background-color: #4338ca; }
.disabled-opacity-70:disabled { opacity: 0.7; cursor: not-allowed; }

/* SCROLLBAR (Advanced Look) */
.scrollbar-thumb-indigo-600::-webkit-scrollbar-thumb { background-color: #4f46e5; border-radius: 6px; }
.scrollbar-track-gray-900::-webkit-scrollbar-track { background-color: #1a1a2e; }
.scrollbar-thumb-indigo-600, .scrollbar-track-gray-900 {
    scrollbar-width: thin;
    scrollbar-color: #4f46e5 #1a1a2e;
}

/* PROGRESS BAR STYLING */
.progress-bar-container {
    background-color: #3a3a5e;
    height: 10px;
    border-radius: 5px;
    overflow: hidden;
}
.progress-bar-fill {
    background-color: #10b981; /* Green */
    height: 100%;
    transition: width 0.5s ease;
}

/* HORIZONTAL SCROLL LIST (Similar Books) */
.h-scroll-list {
    display: flex;
    overflow-x: auto;
    gap: 1.5rem;
    padding-bottom: 1rem;
}
.h-scroll-card {
    min-width: 180px;
    max-width: 180px;
    background-color: #1a1a2e;
    border: 1px solid #3a3a5e;
}
`;
// --- END EMBEDDED ADVANCED CSS STYLES ---


// This line renders the embedded CSS into the document's head
const GlobalStyles = () => <style>{customStyles}</style>;


// --- UTILITY COMPONENTS ---

const CustomModal = ({ isOpen, title, children, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-dark-primary bg-opacity-80 flex items-center justify-center z-50 p-4 transition-opacity">
      <div className="bg-dark-card rounded-xl shadow-2xl p-8 w-full max-w-md transform scale-in transition-transform border border-gray-700">
        <h3 className="text-2xl font-bold text-yellow-300 border-b border-gray-700 pb-3 mb-4">{title}</h3>
        <div className="text-light-text mb-6">{children}</div>
        <button
          onClick={onClose}
          className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover-bg-indigo-700 transition"
          aria-label="Close message"
        >
          Got it
        </button>
      </div>
    </div>
  );
};

// Component for Displaying Quick Review Tags
const QuickReviewTags = ({ tags }) => (
    <div className="flex flex-wrap gap-2 pt-2">
        {tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-indigo-700 text-yellow-300 text-xs font-semibold rounded-full shadow-md transition hover-scale" aria-label={`Review tag: ${tag}`}>
                # {tag}
            </span>
        ))}
    </div>
);

// New component for User Progress Tracker
const UserProgressTracker = ({ readingStatus, pages }) => {
    const percentage = readingStatus * 100;
    const color = percentage === 100 ? 'text-green-500' : 'text-yellow-500';

    return (
        <div className="bg-dark-primary p-4 rounded-xl border border-gray-700 mt-4 shadow-lg">
            <h4 className="text-lg font-semibold text-light-text border-b border-gray-700 pb-2 mb-3 flex items-center">
                <Clock size={18} className="mr-2 text-indigo-600" /> My Reading Progress
            </h4>
            <div className="flex justify-between items-center mb-2">
                <p className="text-sm text-gray-600">You are currently:</p>
                <p className={`text-lg font-extrabold ${color}`}>{percentage.toFixed(0)}% Complete</p>
            </div>
            
            {/* Progress Bar UI */}
            <div className="progress-bar-container mb-2">
                <div 
                    className="progress-bar-fill" 
                    style={{ width: `${percentage}%` }}
                    role="progressbar"
                    aria-valuenow={percentage}
                    aria-valuemin="0"
                    aria-valuemax="100"
                ></div>
            </div>
            <p className="text-xs text-gray-600 text-right">Total Pages: {pages}</p>
        </div>
    );
};


// Component for displaying a single Review Card (Enhanced Look)
const ReviewCard = ({ review }) => {
  // --- MOCK ACTION HANDLERS ---
  const handleAction = (action) => {
      alert(`[DEMO ACTION] ${action} clicked! This would normally update the Java Backend.`);
  };
  
  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'text-green-500';
    if (rating >= 3.5) return 'text-yellow-500';
    return 'text-red-500';
  };

  const mockTags = ['Insightful', 'Great Pacing', 'Character Driven', 'Must Read'];
  
  // Format creation time for display
  const reviewDate = new Date(review.createdAt).toLocaleDateString();

  return (
    <div className="review-card p-5 border-t-4 border-yellow-500 rounded-xl hover-scale transition mb-4 shadow-lg" role="article">
      <div className="flex justify-between items-start mb-3 border-b border-gray-700 pb-3">
        <div className={`flex items-center font-bold text-xl ${getRatingColor(review.rating)}`} aria-label={`Rating: ${review.rating.toFixed(1)} out of 5`}>
          <Star size={18} fill="currentColor" className="mr-2" />
          {review.rating.toFixed(1)} / 5
        </div>
        <div className="text-sm text-gray-600 flex items-center" aria-label={`Posted by user ${review.userId.substring(0, 8)} on ${reviewDate}`}>
            <User size={14} className="mr-1 text-indigo-600" />
            {review.userId.substring(0, 8)}... | {reviewDate}
        </div>
      </div>

      <p className="text-light-text mb-4 italic text-lg" tabIndex="0">"{review.reviewText}"</p>
      
      <QuickReviewTags tags={mockTags} />
      
      <div className="flex items-center justify-between border-t border-gray-700 pt-3 mt-4">
        {/* Voting Buttons */}
        <div className="flex space-x-4">
          <button
            onClick={() => handleAction('Helpful Vote')}
            className={`flex items-center text-sm font-semibold p-2 rounded-full transition text-gray-600 hover:text-light-text`}
            aria-label={`Mark review as helpful. Current count: ${review.helpfulCount}`}
          >
            <ThumbsUp size={16} className="mr-1" /> 
            Helpful ({review.helpfulCount})
          </button>
          <button
            onClick={() => handleAction('Unhelpful Vote')}
            className={`flex items-center text-sm font-semibold p-2 rounded-full transition text-gray-600 hover:text-light-text`}
            aria-label={`Mark review as unhelpful. Current count: ${review.unhelpfulCount}`}
          >
            <ThumbsDown size={16} className="mr-1" /> 
            Unhelpful ({review.unhelpfulCount})
          </button>
        </div>

        {/* Share Button (New Feature) */}
        <button
            onClick={() => handleAction('Share Review')}
            className="text-gray-600 hover:text-green-500 transition"
            title="Share this review"
            aria-label="Share review"
        >
          <Share2 size={18} />
        </button>

        {/* Report Button */}
        <button
          onClick={() => handleAction('Report')}
          className="text-gray-600 hover:text-red-500 transition"
          title="Report inappropriate review"
          aria-label="Report review"
        >
          <AlertTriangle size={18} />
        </button>
      </div>
    </div>
  );
};


// Component for Submitting a new review (Modern Form Look)
const AddReviewForm = ({ bookId, onReviewSubmitted }) => {
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // --- MOCK ACTION HANDLER ---
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (reviewText.length < 10) {
        setError('Review must be at least 10 characters long.');
        return;
    }
    setIsSubmitting(true);
    setError('');

    // Simulate network delay and success
    setTimeout(() => {
        setIsSubmitting(false);
        setReviewText('');
        setRating(5);
        setIsModalOpen(true); 
        
        onReviewSubmitted(); 

    }, 1000); 

  }, [reviewText, onReviewSubmitted]);

  return (
    <div className="bg-dark-card p-6 rounded-xl shadow-2xl border border-gray-700">
      <h3 className="text-2xl font-bold text-light-text mb-4 border-b border-gray-700 pb-2">Post Your Review (Demo)</h3>
      <form onSubmit={handleSubmit}>
        {/* Rating Dropdown */}
        <div className="mb-4">
          <label htmlFor="rating-select" className="block text-sm font-semibold text-gray-600 mb-1">Your Rating (Accessibility)</label>
          <select
            id="rating-select"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="w-full p-2"
            disabled={isSubmitting}
            aria-label="Select your rating"
          >
            {[5, 4, 3, 2, 1].map(r => (
              <option key={r} value={r}>{r} Star{r > 1 && 's'}</option>
            ))}
          </select>
        </div>
        
        {/* Review Text Area */}
        <div className="mb-4">
          <label htmlFor="review-text" className="block text-sm font-semibold text-gray-600 mb-1">Review Details</label>
          <textarea
            id="review-text"
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Share your insightful opinion here..."
            className="w-full p-3 h-28"
            required
            minLength={10}
            disabled={isSubmitting}
            aria-required="true"
          />
        </div>

        {error && <p className="text-red-500 text-sm mb-4" role="alert">{error}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-yellow-500 text-dark-text font-extrabold rounded-lg shadow-lg hover-bg-yellow-600 transition disabled-opacity-70 flex items-center justify-center"
          disabled={isSubmitting}
          aria-label={isSubmitting ? 'Submitting review...' : 'Post review to Novel Nest'}
        >
          {isSubmitting ? 'Submitting (Demo)...' : 'Post to the Nest'}
        </button>
      </form>
      <CustomModal isOpen={isModalOpen} title="Review Accepted (Demo)" onClose={() => setIsModalModal(false)}>
        <p className="text-light-text">The form successfully submitted! You can now showcase your flawless UI.</p>
      </CustomModal>
    </div>
  );
};


// --- LOGIN/REGISTER COMPONENT (NEW FEATURE) ---
const LoginPage = ({ setAuthStatus }) => {
    const [authMode, setAuthMode] = useState('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleAuth = (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // --- MOCK AUTHENTICATION LOGIC ---
        setTimeout(() => {
            setIsLoading(false);
            if (email && password.length >= 6) {
                // SUCCESS: In a real app, this would be a fetch POST to /api/auth/login or /register
                setAuthStatus(true);
            } else {
                setError('Authentication failed. Please check credentials (min 6 chars for password).');
            }
        }, 1500);
    };

    const title = authMode === 'login' ? 'Welcome Back to the Nest' : 'Join the Reading Hive';
    const buttonText = authMode === 'login' ? 'Log In Securely' : 'Create Account';

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-primary p-4">
            <div className="bg-dark-card rounded-xl shadow-2xl p-8 w-full max-w-lg border-t-8 border-yellow-500">
                <h2 className="text-3xl font-extrabold text-light-text mb-4 border-b border-gray-700 pb-3 flex items-center justify-center">
                    <BookOpen size={32} className="mr-3 text-yellow-500" /> {title}
                </h2>
                {error && <p className="text-red-500 text-sm mb-4 p-3 bg-dark-primary rounded-lg border border-red-500" role="alert">{error}</p>}
                
                <form onSubmit={handleAuth} className="space-y-4">
                    {/* Email Input */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-600 mb-1 flex items-center"><Mail size={14} className="mr-2 text-indigo-600" /> Email Address</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="user@example.com"
                            required
                            className="w-full p-3"
                            aria-label="Email Address"
                        />
                    </div>
                    {/* Password Input */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-semibold text-gray-600 mb-1 flex items-center"><Hash size={14} className="mr-2 text-indigo-600" /> Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Minimum 6 characters"
                            required
                            minLength={6}
                            className="w-full p-3"
                            aria-label="Password"
                        />
                    </div>
                    
                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full py-4 bg-indigo-600 text-white font-extrabold rounded-lg transition hover-bg-indigo-700 shadow-lg disabled-opacity-70 flex items-center justify-center mt-6"
                        disabled={isLoading}
                        aria-label={buttonText}
                    >
                        {isLoading ? 'Processing...' : buttonText}
                    </button>
                </form>
                
                {/* Switch Mode */}
                <div className="mt-6 text-center">
                    <button 
                        onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                        className="text-yellow-500 hover:text-yellow-300 text-sm font-semibold transition"
                        aria-label={authMode === 'login' ? 'Switch to register mode' : 'Switch to login mode'}
                    >
                        {authMode === 'login' ? "New here? Create an Account." : "Already have an account? Log In."}
                    </button>
                </div>
            </div>
        </div>
    );
};


// --- MAIN APPLICATION COMPONENT ---

const NovelNestApp = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [reviews, setReviews] = useState(initialMockReview); 
  const [selectedBook, setSelectedBook] = useState(mockBooks[0]); 
  
  const [activeGenre, setActiveGenre] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  
  // --- NEW AUTHENTICATION STATE ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  // MOCK REVIEW FETCH: ensures the initial mock review is always shown.
  const fetchReviews = useCallback(() => {
    setReviews(initialMockReview); 
  }, []);

  useEffect(() => {
    fetchReviews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedBook]); 
  
  // --- CALCULATIONS ---

  const filteredAndSortedBooks = useMemo(() => {
    const query = searchQuery.toLowerCase();
    
    // 1. Filter
    let filtered = mockBooks.filter(book =>
        (book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)) &&
        (activeGenre === 'All' || book.genre === activeGenre)
    );

    // 2. Sort 
    if (sortBy === 'author') {
        filtered.sort((a, b) => a.author.localeCompare(b.author));
    } else if (sortBy === 'newest') {
        // Mock sorting by newest year first
        filtered.sort((a, b) => b.year - a.year);
    }
    
    return filtered;
  }, [searchQuery, activeGenre, sortBy]); 

  const handleBookSelect = (book) => {
    setSelectedBook(book);
    setSearchQuery(''); 
  };
  
  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return total / reviews.length;
  }, [reviews]);

  const uniqueGenres = useMemo(() => {
    const genres = mockBooks.map(b => b.genre);
    return ['All', ...new Set(genres)];
  }, []);
  
  
  // --- MAIN RENDER LOGIC ---

  if (!isLoggedIn) {
      // Show the dedicated Login Page if the user is not logged in
      return (
          <>
            <GlobalStyles />
            <LoginPage setAuthStatus={setIsLoggedIn} />
          </>
      );
  }


  return (
    <div className="min-h-screen">
      <GlobalStyles />
      
      {/* Header - Advanced Look: Added Quick Search */}
      <header className="bg-indigo-700 shadow-2xl sticky top-0 z-10 transition-shadow">
        <div className="max-w-7xl mx-auto py-4 px-4 sm-p-6 lg-p-8 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-yellow-300 transition-colors">
            <BookOpen size={28} className="inline mr-3 transition-transform" /> Novel Nest
          </h1>
          {/* Header Search Bar (New Feature) */}
          <div className="relative flex-grow max-w-lg mx-8 hidden sm:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Quick search by title..."
                className="w-full py-2 pl-10 pr-4 bg-dark-primary border border-gray-700 rounded-lg text-sm"
                aria-label="Quick search books"
              />
          </div>
          {/* User Profile and My Shelf */}
          <div className="flex items-center space-x-4">
              <button className="flex items-center text-light-text font-semibold p-2 rounded-lg hover:bg-dark-primary transition border border-yellow-500" aria-label="Go to My Reading List">
                  <List size={20} className="mr-2 text-yellow-500" /> My Shelf
              </button>
              {/* Log Out Button */}
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="flex items-center text-red-500 font-semibold p-2 rounded-full hover:bg-dark-primary transition border border-gray-700" 
                aria-label="Log Out"
              >
                  <LogOut size={20} className="mr-2" /> Log Out
              </button>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto p-4 sm-p-6 lg-p-8">
        <div className="lg-grid-cols-3 lg-gap-8 flex flex-col lg:flex-row">
          
          {/* Left Column: Search, Filters, & Book List (Wider on Desktop) */}
          <div className="w-full lg:w-1-4 space-y-6 flex-shrink-0">
            <div className="text-2xl font-bold text-light-text mb-4 border-b border-gray-700 pb-2 flex items-center">
                <TrendingUp size={20} className="mr-2 text-green-500" /> Discover Bestsellers
            </div>
            
            {/* Search Input (Sidebar Version) */}
            <div className="relative mb-6 block sm:hidden">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title or author..."
                className="w-full py-3 pl-10 pr-4"
                aria-label="Search books by title or author"
              />
            </div>

            {/* Dynamic User Tags (New Feature) */}
             <div className="bg-dark-card p-4 rounded-xl shadow-lg border border-gray-700">
                <h4 className="text-lg font-semibold text-light-text border-b border-gray-700 pb-2 mb-3 flex items-center">
                    <User size={18} className="mr-2 text-indigo-600" /> My Reading Tags
                </h4>
                <div className="flex flex-wrap gap-2 text-sm">
                    {['#SciFiFanatic', '#MustRead', '#100PagesAWeek', '#WeirObsessed'].map(tag => (
                        <span key={tag} className="px-3 py-1 bg-dark-primary text-gray-500 rounded-full border border-gray-700 transition hover:text-yellow-300" aria-label={`Personal reading tag: ${tag}`}>
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
            
            {/* Filter and Sort Options */}
            <div className="bg-dark-card p-5 rounded-xl shadow-lg border border-gray-700 space-y-5">
                <h4 className="text-lg font-semibold text-light-text border-b border-gray-700 pb-2 flex items-center">
                    <Filter size={18} className="mr-2 text-yellow-500" /> Refine Results
                </h4>
                {/* Genre Filter */}
                <div>
                    <label htmlFor="genre-filter" className="block text-sm font-semibold text-gray-600 mb-1">Filter by Genre</label>
                    <select 
                        id="genre-filter"
                        className="w-full p-2"
                        value={activeGenre}
                        onChange={(e) => setActiveGenre(e.target.value)}
                        aria-label="Select genre filter"
                    >
                        {uniqueGenres.map(genre => (
                            <option key={genre} value={genre}>{genre}</option>
                        ))}
                    </select>
                </div>
                {/* Sort By */}
                <div>
                    <label htmlFor="sort-by" className="block text-sm font-semibold text-gray-600 mb-1">Sort By</label>
                    <select 
                        id="sort-by"
                        className="w-full p-2"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        aria-label="Select sorting option"
                    >
                        <option value="rating">Highest Rating (Mock)</option>
                        <option value="author">Author Name</option>
                        <option value="newest">Newest Published Date</option>
                    </select>
                </div>
            </div>

            {/* Book Results List */}
            <div className="space-y-4 max-h-[80vh] overflow-y-auto pr-2 scrollbar-thumb-indigo-600 scrollbar-track-gray-900" role="list">
              {filteredAndSortedBooks.length > 0 ? (
                filteredAndSortedBooks.map(book => (
                  <button
                    key={book.id}
                    onClick={() => handleBookSelect(book)}
                    className={`w-full text-left p-4 rounded-xl shadow-lg transition hover-scale border ${
                      selectedBook?.id === book.id ? 'bg-indigo-700 border-yellow-500' : 'bg-dark-card border-gray-700 hover:border-indigo-600'
                    }`}
                    aria-label={`Select book: ${book.title} by ${book.author}`}
                    role="listitem"
                  >
                    <div className="text-lg font-semibold text-light-text truncate">{book.title}</div>
                    <div className="text-sm text-gray-600 italic">by {book.author}</div>
                  </button>
                ))
              ) : (
                <div className="text-gray-600 p-4 bg-dark-card rounded-xl shadow border border-dashed border-gray-700 text-center">No results for current filters.</div>
              )}
            </div>
          </div>
          
          {/* Right Column: Book Details & Reviews (Wider on Desktop) */}
          <div className="w-full lg:w-3-4 mt-8 lg:mt-0 space-y-8 lg-col-span-2">
            {selectedBook && (
              <>
                {/* Book Header Card - Increased Info Density */}
                <div className="bg-dark-card p-8 rounded-xl shadow-2xl border-t-8 border-yellow-500 transition-shadow">
                  <div className="flex items-start space-x-8">
                    {/* Mock Cover */}
                    <div className={`w-24 h-40 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-extrabold text-xl shadow-lg ${selectedBook.cover}`}>
                      <BookOpen size={40} />
                    </div>
                    
                    {/* Details */}
                    <div className="flex-grow">
                      <p className="text-sm text-yellow-300 font-semibold mb-1">{selectedBook.genre}</p>
                      <h2 className="text-4xl font-extrabold text-light-text mb-2">{selectedBook.title}</h2>
                      <p className="text-xl text-indigo-600 font-semibold mb-4">by {selectedBook.author}</p>
                      
                      {/* Metadata Table */}
                      <div className="grid grid-cols-2 gap-x-6 text-base border-t border-b border-gray-700 py-3 mb-4">
                          <div className="flex items-center text-gray-500 py-1"><Hash size={14} className="mr-3 text-indigo-600" /> ISBN: <span className="text-light-text ml-1">{selectedBook.isbn}</span></div>
                          <div className="flex items-center text-gray-500 py-1"><Calendar size={14} className="mr-3 text-indigo-600" /> Published: <span className="text-light-text ml-1">{selectedBook.year}</span></div>
                          <div className="flex items-center text-gray-500 py-1"><Globe size={14} className="mr-3 text-indigo-600" /> Publisher: <span className="text-light-text ml-1">{selectedBook.publisher}</span></div>
                          <div className="flex items-center text-gray-500 py-1"><BookOpen size={14} className="mr-3 text-indigo-600" /> Pages: <span className="text-light-text ml-1">{selectedBook.pages}</span></div>
                      </div>
                      
                      <p className="text-gray-600 italic border-l-4 border-gray-700 pl-4 text-base" tabIndex="0">"{selectedBook.summary}"</p>
                      
                      {/* Author Bio Snippet (New Feature) */}
                      <div className="mt-4 p-3 bg-dark-primary rounded-lg border border-gray-700">
                          <p className="text-sm text-gray-600 font-semibold flex items-center mb-1">
                              <CornerDownRight size={14} className="mr-2 text-yellow-500" /> About the Author:
                          </p>
                          <p className="text-sm text-light-text">{selectedBook.authorBio.substring(0, 100)}...</p>
                      </div>

                      {/* User Progress Tracker */}
                      <UserProgressTracker readingStatus={selectedBook.readingStatus} pages={selectedBook.pages} />

                      <div className="flex items-center justify-between mt-5 pt-3 border-t border-gray-700">
                        {/* Overall Rating */}
                        <div className="flex items-center">
                          <span className="text-3xl font-bold text-light-text mr-3">
                            {averageRating.toFixed(1)}
                          </span>
                          <Star size={24} className="text-yellow-500 fill-yellow-500" />
                          <span className="ml-4 text-base text-gray-600">
                            ({reviews.length} community ratings)
                          </span>
                        </div>
                         {/* Want to Read Button (New Social Feature) */}
                        <button className="flex items-center bg-green-500 text-dark-text font-semibold px-4 py-2 rounded-lg transition hover:opacity-90" aria-label="Add book to your want to read list">
                            <Bookmark size={18} className="mr-2" /> Want to Read
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Avg. Reading Metrics Mock Visualization */}
                <div className="bg-dark-card p-6 rounded-xl shadow-lg border border-gray-700">
                    <h3 className="text-xl font-bold text-light-text mb-4 border-b border-gray-700 pb-2 flex items-center"><BarChart size={18} className="mr-2 text-yellow-500" /> User Activity Summary (Advanced)</h3>
                    <div className="grid grid-cols-4 gap-4 text-center">
                        <div className="p-3 bg-dark-primary rounded-lg border border-gray-800">
                            <p className="text-3xl font-extrabold text-green-500">8.2h</p>
                            <p className="text-sm text-gray-600">Avg. Time to Finish</p>
                        </div>
                        <div className="p-3 bg-dark-primary rounded-lg border border-gray-800">
                            <p className="text-3xl font-extrabold text-indigo-600">65k</p>
                            <p className="text-sm text-gray-600">Reviews Read</p>
                        </div>
                         <div className="p-3 bg-dark-primary rounded-lg border border-gray-800">
                            <p className="text-3xl font-extrabold text-yellow-500">22%</p>
                            <p className="text-sm text-gray-600">Abandoned Rate</p>
                        </div>
                        <div className="p-3 bg-dark-primary rounded-lg border border-gray-800">
                            <p className="text-3xl font-extrabold text-light-text">302</p>
                            <p className="text-sm text-gray-600">Active Readers</p>
                        </div>
                    </div>
                </div>

                {/* Community Consensus Block (New Feature) */}
                <div className="bg-dark-card p-6 rounded-xl shadow-lg border border-gray-700">
                    <h3 className="text-xl font-bold text-light-text mb-4 border-b border-gray-700 pb-2 flex items-center"><Zap size={18} className="mr-2 text-indigo-600" /> Community Consensus</h3>
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-600">Overall Reader Sentiment Score:</p>
                        <p className="text-4xl font-extrabold text-green-500">88%</p>
                    </div>
                </div>

                {/* Add Review Form */}
                <AddReviewForm 
                  bookId={selectedBook.id} 
                  onReviewSubmitted={() => fetchReviews(selectedBook.id)} 
                />
                
                {/* Similar Books Mock Section */}
                <div className="mt-8">
                    <h3 className="text-2xl font-bold text-light-text pb-2 border-b border-gray-700 mb-4">
                        Similar Books You Might Enjoy
                    </h3>
                    <div className="h-scroll-list">
                        {mockBooks.slice(1, 5).map(book => (
                            <button key={book.id} className="h-scroll-card p-4 rounded-xl shadow-lg transition hover-scale border-gray-700 text-left" aria-label={`View similar book: ${book.title}`}>
                                <div className={`w-full h-24 rounded-lg flex items-center justify-center text-white mb-2 ${book.cover}`}>
                                    <BookOpen size={24} />
                                </div>
                                <div className="text-md font-semibold text-light-text truncate">{book.title}</div>
                                <div className="text-xs text-gray-600">by {book.author}</div>
                            </button>
                        ))}
                        <button className="h-scroll-card p-4 rounded-xl shadow-lg transition hover-scale border-gray-700 text-center flex items-center justify-center" aria-label="Discover more recommended books">
                            <ChevronRight size={30} className="text-indigo-600" />
                        </button>
                    </div>
                </div>


                {/* Reviews List */}
                <div className="space-y-4 pt-4">
                  <h3 className="text-2xl font-bold text-light-text pb-2 border-b border-gray-700">Reader Feedback ({reviews.length})</h3>
                  {reviews.length > 0 ? (
                    reviews.map(review => (
                      <ReviewCard 
                        key={review.id} 
                        review={review} 
                      />
                    ))
                  ) : (
                    <div className="bg-dark-card p-6 rounded-xl shadow border border-dashed border-gray-700 text-gray-600 text-center">
                      Be the first insightful reader to review "{selectedBook.title}"!
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-gray-600 text-center py-4 mt-10 border-t border-gray-700">
        <p className="text-sm">© 2024 Novel Nest | Advanced Full-Stack Demo Project</p>
      </footer>
    </div>
  );
};

export default NovelNestApp;
