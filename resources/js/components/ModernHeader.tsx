import React, { useEffect, useRef, useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { gsap } from 'gsap';
import { 
    Search, 
    Bell, 
    User, 
    ChevronDown, 
    Menu, 
    X, 
    Home,
    BookOpen,
    Brain,
    Trophy,
    Settings,
    LogOut,
    LogIn,
    UserPlus
} from 'lucide-react';

interface NavItem {
    title: string;
    href: string;
    icon?: any;
    isActive?: boolean;
}

interface AuthUser {
    id: number;
    name: string;
    email: string;
    avatar?: string;
}

interface PageProps extends Record<string, any> {
    auth: {
        user: AuthUser | null;
    };
}

interface SearchResult {
    id: number;
    title: string;
    slug: string;
    description: string;
    price: number;
    image_path: string;
}

const navigationItems: NavItem[] = [
    { title: 'Home', href: '/', icon: Home },
    { title: 'Courses', href: '/courses', icon: BookOpen },
    { title: 'AI Tools', href: '/ai-tools', icon: Brain },
];

const ModernHeader = () => {
    const { props } = usePage<PageProps>();
    const { auth } = props;
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showSearchResults, setShowSearchResults] = useState(false);
    const [mobileSearchQuery, setMobileSearchQuery] = useState('');
    const [mobileSearchResults, setMobileSearchResults] = useState<SearchResult[]>([]);
    const [mobileIsSearching, setMobileIsSearching] = useState(false);
    const [showMobileSearchResults, setShowMobileSearchResults] = useState(false);
    const [isCoursesDropdownOpen, setIsCoursesDropdownOpen] = useState(false);
    const [allCourses, setAllCourses] = useState<SearchResult[]>([]);
    
    const headerRef = useRef<HTMLElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);
    const navRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLDivElement>(null);
    const mobileMenuRef = useRef<HTMLDivElement>(null);
    const particlesRef = useRef<HTMLCanvasElement>(null);
    const searchResultsRef = useRef<HTMLDivElement>(null);
    const coursesDropdownRef = useRef<HTMLDivElement>(null);

    // Scroll effect
    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setIsScrolled(scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Search functionality with debounce
    useEffect(() => {
        const delayedSearch = setTimeout(() => {
            if (searchQuery.trim()) {
                handleSearch(searchQuery);
            } else {
                setSearchResults([]);
                setShowSearchResults(false);
            }
        }, 300);

        return () => clearTimeout(delayedSearch);
    }, [searchQuery]);

    // Mobile search functionality with debounce
    useEffect(() => {
        const delayedMobileSearch = setTimeout(() => {
            if (mobileSearchQuery.trim()) {
                handleMobileSearch(mobileSearchQuery);
            } else {
                setMobileSearchResults([]);
                setShowMobileSearchResults(false);
            }
        }, 300);

        return () => clearTimeout(delayedMobileSearch);
    }, [mobileSearchQuery]);

    // Close search results when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchResultsRef.current && !searchResultsRef.current.contains(event.target as Node) &&
                searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowSearchResults(false);
            }
            
            // Close courses dropdown when clicking outside
            if (coursesDropdownRef.current && !coursesDropdownRef.current.contains(event.target as Node)) {
                setIsCoursesDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Fetch all courses for dropdown
    useEffect(() => {
        const fetchAllCourses = async () => {
            try {
                const response = await fetch('/api/courses');
                const courses = await response.json();
                setAllCourses(courses);
            } catch (error) {
                console.error('Error fetching courses:', error);
            }
        };

        fetchAllCourses();
    }, []);

    const handleSearch = async (query: string) => {
        if (!query.trim()) return;
        
        setIsSearching(true);
        try {
            const response = await fetch(`/api/courses/search?query=${encodeURIComponent(query)}`);
            const results = await response.json();
            setSearchResults(results);
            setShowSearchResults(true);
        } catch (error) {
            console.error('Search error:', error);
            setSearchResults([]);
        } finally {
            setIsSearching(false);
        }
    };

    const handleMobileSearch = async (query: string) => {
        if (!query.trim()) return;
        
        setMobileIsSearching(true);
        try {
            const response = await fetch(`/api/courses/search?query=${encodeURIComponent(query)}`);
            const results = await response.json();
            setMobileSearchResults(results);
            setShowMobileSearchResults(true);
        } catch (error) {
            console.error('Mobile search error:', error);
            setMobileSearchResults([]);
        } finally {
            setMobileIsSearching(false);
        }
    };

    const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    };

    const handleMobileSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setMobileSearchQuery(e.target.value);
    };

    const handleSearchResultClick = (slug: string) => {
        setShowSearchResults(false);
        setSearchQuery('');
        router.visit(`/courses/${slug}`);
    };

    // Helper functions for course categorization
    const getAcademicCourses = () => {
        return allCourses.filter(course => 
            !course.title.toLowerCase().includes('ai') && 
            !course.title.toLowerCase().includes('artificial intelligence')
        );
    };

    const getAICourses = () => {
        return allCourses.filter(course => 
            course.title.toLowerCase().includes('ai') || 
            course.title.toLowerCase().includes('artificial intelligence')
        );
    };

    const handleCourseClick = (slug: string) => {
        setIsCoursesDropdownOpen(false);
        router.visit(`/courses/${slug}`);
    };

    const handleMobileSearchResultClick = (slug: string) => {
        setShowMobileSearchResults(false);
        setMobileSearchQuery('');
        setIsMobileMenuOpen(false);
        router.visit(`/courses/${slug}`);
    };

    // Particle animation
    useEffect(() => {
        const canvas = particlesRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = 80;

        const particles: Array<{
            x: number;
            y: number;
            vx: number;
            vy: number;
            life: number;
            maxLife: number;
        }> = [];

        const createParticle = (x: number, y: number) => {
            particles.push({
                x,
                y,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                life: 60,
                maxLife: 60
            });
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Update and draw particles
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.life--;

                const alpha = p.life / p.maxLife;
                ctx.fillStyle = `rgba(99, 102, 241, ${alpha * 0.3})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
                ctx.fill();

                if (p.life <= 0) {
                    particles.splice(i, 1);
                }
            }

            // Randomly create particles
            if (Math.random() < 0.02) {
                createParticle(Math.random() * canvas.width, Math.random() * canvas.height);
            }

            requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            canvas.width = window.innerWidth;
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // GSAP animations
    useEffect(() => {
        const tl = gsap.timeline();
        
        // Set initial state to ensure components are properly positioned
        gsap.set([logoRef.current, navRef.current?.children || [], searchRef.current], {
            opacity: 0
        });
        
        tl.to(logoRef.current, {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.out'
        })
        .to(navRef.current?.children || [], {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out'
        }, '-=0.5')
        .to(searchRef.current, {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.7)'
        }, '-=0.3');
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        
        if (!isMobileMenuOpen) {
            gsap.fromTo(mobileMenuRef.current,
                { x: '100%', opacity: 0 },
                { x: '0%', opacity: 1, duration: 0.5, ease: 'power3.out' }
            );
        }
    };

    return (
        <>
            <header 
                ref={headerRef}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                    isScrolled 
                        ? 'bg-black/80 backdrop-blur-xl shadow-2xl shadow-purple-500/10' 
                        : 'bg-transparent'
                }`}
            >
                {/* Particle Canvas */}
                <canvas 
                    ref={particlesRef}
                    className="absolute inset-0 pointer-events-none z-0"
                />

                {/* Gradient Border */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
                
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        
                        {/* Logo */}
                        <div ref={logoRef} className="flex items-center">
                            <Link href="/" className="group flex items-center space-x-3">
                                <div className="relative">
                                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                        <span className="text-white font-bold text-xl">E</span>
                                    </div>
                                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-blue-500 rounded-xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-300" />
                                </div>
                                <div className="hidden sm:block">
                                    <div className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                                        EnvoEdu
                                    </div>
                                    <div className="text-xs text-gray-400 -mt-1">Master Your Future</div>
                                </div>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <nav ref={navRef} className="hidden lg:flex items-center space-x-8">
                            {navigationItems.map((item, index) => {
                                if (item.title === 'Courses') {
                                    return (
                                        <div key={item.title} className="relative" ref={coursesDropdownRef}>
                                            <button
                                                onClick={() => setIsCoursesDropdownOpen(!isCoursesDropdownOpen)}
                                                className="group relative flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-300"
                                            >
                                                <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                                                <span className="font-medium">{item.title}</span>
                                                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isCoursesDropdownOpen ? 'rotate-180' : ''}`} />
                                                <div className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-500 group-hover:w-full transition-all duration-300" />
                                            </button>

                                            {/* Courses Dropdown */}
                                            {isCoursesDropdownOpen && (
                                                <div className="absolute top-full mt-2 left-0 w-80 bg-gray-900/95 backdrop-blur-xl border border-gray-700 rounded-xl shadow-2xl z-50">
                                                    <div className="p-4">
                                                        {/* Category Links */}
                                                        <div className="flex space-x-4 mb-4 pb-3 border-b border-gray-700">
                                                            <Link 
                                                                href="/courses/academic"
                                                                onClick={() => setIsCoursesDropdownOpen(false)}
                                                                className="flex-1 text-center px-3 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
                                                            >
                                                                Academic & Competitive
                                                            </Link>
                                                            <Link 
                                                                href="/courses/ai"
                                                                onClick={() => setIsCoursesDropdownOpen(false)}
                                                                className="flex-1 text-center px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-200"
                                                            >
                                                                Artificial Intelligence
                                                            </Link>
                                                        </div>

                                                        {/* Academic Courses */}
                                                        {getAcademicCourses().length > 0 && (
                                                            <div className="mb-4">
                                                                <h4 className="text-white font-semibold text-sm mb-2 flex items-center">
                                                                    <BookOpen className="w-4 h-4 mr-2 text-purple-400" />
                                                                    Academic & Competitive
                                                                </h4>
                                                                <div className="space-y-1">
                                                                    {getAcademicCourses().slice(0, 3).map((course) => (
                                                                        <button
                                                                            key={course.id}
                                                                            onClick={() => handleCourseClick(course.slug)}
                                                                            className="w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200 text-sm"
                                                                        >
                                                                            <div className="font-medium">{course.title}</div>
                                                                            <div className="text-xs text-purple-400">₹{course.price}</div>
                                                                        </button>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}

                                                        {/* AI Courses */}
                                                        {getAICourses().length > 0 && (
                                                            <div>
                                                                <h4 className="text-white font-semibold text-sm mb-2 flex items-center">
                                                                    <Brain className="w-4 h-4 mr-2 text-blue-400" />
                                                                    Artificial Intelligence
                                                                </h4>
                                                                <div className="space-y-1">
                                                                    {getAICourses().slice(0, 3).map((course) => (
                                                                        <button
                                                                            key={course.id}
                                                                            onClick={() => handleCourseClick(course.slug)}
                                                                            className="w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200 text-sm"
                                                                        >
                                                                            <div className="font-medium">{course.title}</div>
                                                                            <div className="text-xs text-blue-400">₹{course.price}</div>
                                                                        </button>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}

                                                        {/* View All Link */}
                                                        <div className="mt-4 pt-3 border-t border-gray-700">
                                                            <Link 
                                                                href="/courses"
                                                                onClick={() => setIsCoursesDropdownOpen(false)}
                                                                className="block w-full text-center px-3 py-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200 text-sm font-medium"
                                                            >
                                                                View All Courses →
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                }
                                
                                return (
                                    <Link
                                        key={item.title}
                                        href={item.href}
                                        className="group relative flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-300"
                                    >
                                        <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                                        <span className="font-medium">{item.title}</span>
                                        <div className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-500 group-hover:w-full transition-all duration-300" />
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Search & Actions */}
                        <div className="flex items-center space-x-4">
                            
                            {/* Search */}
                            <div 
                                ref={searchRef}
                                className={`hidden md:flex relative`}
                            >
                                <div className={`flex items-center space-x-3 bg-gray-900/50 backdrop-blur-sm rounded-full px-4 py-2 border transition-all duration-300 relative z-50 ${
                                    isSearchFocused 
                                        ? 'border-purple-500/50 shadow-lg shadow-purple-500/25' 
                                        : 'border-gray-700'
                                }`}>
                                    <Search className="w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search courses..."
                                        value={searchQuery}
                                        onChange={handleSearchInputChange}
                                        className="bg-transparent text-white placeholder-gray-400 border-none outline-none text-sm w-40 focus:w-60 transition-all duration-300"
                                        onFocus={() => {
                                            setIsSearchFocused(true);
                                            if (searchResults.length > 0) {
                                                setShowSearchResults(true);
                                            }
                                        }}
                                        onBlur={() => setIsSearchFocused(false)}
                                    />
                                    {isSearching && (
                                        <div className="w-4 h-4 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
                                    )}
                                </div>

                                {/* Search Results Dropdown */}
                                {showSearchResults && searchResults.length > 0 && (
                                    <div 
                                        ref={searchResultsRef}
                                        className="absolute top-full mt-2 left-0 right-0 bg-gray-900/95 backdrop-blur-xl border border-gray-700 rounded-xl shadow-2xl max-h-96 overflow-y-auto z-50"
                                    >
                                        {searchResults.map((course) => (
                                            <div
                                                key={course.id}
                                                onClick={() => handleSearchResultClick(course.slug)}
                                                className="px-4 py-3 hover:bg-gray-800/50 cursor-pointer border-b border-gray-700/50 last:border-b-0 transition-colors duration-200"
                                            >
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-500 rounded-lg flex items-center justify-center">
                                                        <BookOpen className="w-5 h-5 text-white" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="text-white font-medium text-sm truncate">{course.title}</h4>
                                                        <p className="text-gray-400 text-xs truncate">{course.description}</p>
                                                        <div className="flex items-center space-x-2 mt-1">
                                                            <span className="text-purple-400 text-xs font-semibold">₹{course.price}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* No Results */}
                                {showSearchResults && searchResults.length === 0 && searchQuery.trim() && !isSearching && (
                                    <div 
                                        ref={searchResultsRef}
                                        className="absolute top-full mt-2 left-0 right-0 bg-gray-900/95 backdrop-blur-xl border border-gray-700 rounded-xl shadow-2xl z-50"
                                    >
                                        <div className="px-4 py-6 text-center">
                                            <Search className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                                            <p className="text-gray-400 text-sm">No courses found for "{searchQuery}"</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Notifications - Only show when authenticated */}
                            {auth.user && (
                                <button className="relative p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-300 group">
                                    <Bell className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-pink-500 to-red-500 rounded-full animate-pulse" />
                                </button>
                            )}

                            {/* Authentication Section */}
                            {auth.user ? (
                                /* Authenticated User Profile */
                                <div className="relative">
                                    <button
                                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                                        className="flex items-center space-x-2 p-2 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-300 group"
                                    >
                                        <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center overflow-hidden">
                                            {auth.user.avatar ? (
                                                <img 
                                                    src={auth.user.avatar} 
                                                    alt={auth.user.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <span className="text-white font-semibold text-sm">
                                                    {auth.user.name.charAt(0).toUpperCase()}
                                                </span>
                                            )}
                                        </div>
                                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
                                    </button>

                                    {/* Profile Dropdown Menu */}
                                    {isProfileOpen && (
                                        <div className="absolute right-0 top-full mt-2 w-56 bg-gray-900/95 backdrop-blur-xl rounded-xl border border-gray-700 shadow-2xl">
                                            <div className="p-4 border-b border-gray-700">
                                                <div className="text-white font-medium">{auth.user.name}</div>
                                                <div className="text-gray-400 text-sm">{auth.user.email}</div>
                                            </div>
                                            <div className="p-2">
                                                <Link 
                                                    href="/dashboard"
                                                    className="w-full flex items-center space-x-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200"
                                                >
                                                    <User className="w-4 h-4" />
                                                    <span>Dashboard</span>
                                                </Link>
                                                <Link 
                                                    href="/settings/profile"
                                                    className="w-full flex items-center space-x-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200"
                                                >
                                                    <Settings className="w-4 h-4" />
                                                    <span>Settings</span>
                                                </Link>
                                                <Link 
                                                    href="/logout"
                                                    method="post"
                                                    as="button"
                                                    className="w-full flex items-center space-x-3 px-3 py-2 text-gray-300 hover:text-red-400 hover:bg-gray-800/50 rounded-lg transition-all duration-200"
                                                >
                                                    <LogOut className="w-4 h-4" />
                                                    <span>Logout</span>
                                                </Link>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                /* Guest User - Login/Register */
                                <div className="flex items-center space-x-2">
                                    <Link
                                        href="/login"
                                        className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-300 group"
                                    >
                                        <LogIn className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                                        <span className="hidden sm:inline">Login</span>
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-300 group"
                                    >
                                        <UserPlus className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                                        <span className="hidden sm:inline">Register</span>
                                    </Link>
                                </div>
                            )}

                            {/* Mobile Search & Menu Buttons */}
                            <div className="flex items-center space-x-2 lg:hidden">
                                {/* Mobile Search Toggle (shows only on very small screens) */}
                                <button
                                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                    className="md:hidden p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-300"
                                >
                                    <Search className="w-5 h-5" />
                                </button>

                                {/* Mobile Menu Button */}
                                <button
                                    onClick={toggleMobileMenu}
                                    className="p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-300"
                                >
                                    {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <>
                    <div 
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                    <div 
                        ref={mobileMenuRef}
                        className="fixed top-0 right-0 h-full w-80 bg-gray-900/95 backdrop-blur-xl z-50 lg:hidden border-l border-gray-700"
                    >
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-8">
                                <div className="text-xl font-bold text-white">Menu</div>
                                <button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="p-2 text-gray-400 hover:text-white rounded-lg"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            
                            <nav className="space-y-4">
                                {navigationItems.map((item) => {
                                    if (item.title === 'Courses') {
                                        return (
                                            <div key={item.title}>
                                                <button
                                                    onClick={() => setIsCoursesDropdownOpen(!isCoursesDropdownOpen)}
                                                    className="w-full flex items-center justify-between p-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200"
                                                >
                                                    <div className="flex items-center space-x-3">
                                                        <item.icon className="w-5 h-5" />
                                                        <span className="font-medium">{item.title}</span>
                                                    </div>
                                                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isCoursesDropdownOpen ? 'rotate-180' : ''}`} />
                                                </button>

                                                {/* Mobile Courses Dropdown */}
                                                {isCoursesDropdownOpen && (
                                                    <div className="mt-2 ml-4 space-y-2">
                                                        {/* Category Links */}
                                                        <div className="space-y-2 mb-4">
                                                            <Link 
                                                                href="/courses/academic"
                                                                onClick={() => {
                                                                    setIsCoursesDropdownOpen(false);
                                                                    setIsMobileMenuOpen(false);
                                                                }}
                                                                className="block px-3 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-medium text-sm text-center hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
                                                            >
                                                                Academic & Competitive
                                                            </Link>
                                                            <Link 
                                                                href="/courses/ai"
                                                                onClick={() => {
                                                                    setIsCoursesDropdownOpen(false);
                                                                    setIsMobileMenuOpen(false);
                                                                }}
                                                                className="block px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium text-sm text-center hover:from-blue-600 hover:to-purple-600 transition-all duration-200"
                                                            >
                                                                Artificial Intelligence
                                                            </Link>
                                                        </div>

                                                        {/* Individual Courses */}
                                                        <div className="space-y-1">
                                                            {allCourses.slice(0, 6).map((course) => (
                                                                <button
                                                                    key={course.id}
                                                                    onClick={() => {
                                                                        handleCourseClick(course.slug);
                                                                        setIsMobileMenuOpen(false);
                                                                    }}
                                                                    className="w-full text-left px-3 py-2 text-gray-400 hover:text-white hover:bg-gray-800/30 rounded-lg transition-all duration-200 text-sm"
                                                                >
                                                                    <div className="font-medium">{course.title}</div>
                                                                    <div className="text-xs text-purple-400">₹{course.price}</div>
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    }
                                    
                                    return (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            className="flex items-center space-x-3 p-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            <item.icon className="w-5 h-5" />
                                            <span className="font-medium">{item.title}</span>
                                        </Link>
                                    );
                                })}
                            </nav>

                            {/* Mobile Search */}
                            <div className="mt-8">
                                <div className="relative">
                                    <div className="flex items-center space-x-3 bg-gray-800/50 rounded-lg px-4 py-3">
                                        <Search className="w-5 h-5 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Search courses..."
                                            value={mobileSearchQuery}
                                            onChange={handleMobileSearchInputChange}
                                            className="bg-transparent text-white placeholder-gray-400 border-none outline-none flex-1"
                                        />
                                        {mobileIsSearching && (
                                            <div className="w-5 h-5 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
                                        )}
                                    </div>

                                    {/* Mobile Search Results */}
                                    {showMobileSearchResults && mobileSearchResults.length > 0 && (
                                        <div className="mt-3 bg-gray-800/50 rounded-lg border border-gray-700 max-h-64 overflow-y-auto">
                                            {mobileSearchResults.map((course) => (
                                                <div
                                                    key={course.id}
                                                    onClick={() => handleMobileSearchResultClick(course.slug)}
                                                    className="px-4 py-3 hover:bg-gray-700/50 cursor-pointer border-b border-gray-700/30 last:border-b-0 transition-colors duration-200"
                                                >
                                                    <div className="flex items-center space-x-3">
                                                        <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                                                            <BookOpen className="w-4 h-4 text-white" />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <h4 className="text-white font-medium text-sm truncate">{course.title}</h4>
                                                            <p className="text-gray-400 text-xs truncate">{course.description}</p>
                                                            <div className="flex items-center space-x-2 mt-1">
                                                                <span className="text-purple-400 text-xs font-semibold">₹{course.price}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Mobile No Results */}
                                    {showMobileSearchResults && mobileSearchResults.length === 0 && mobileSearchQuery.trim() && !mobileIsSearching && (
                                        <div className="mt-3 bg-gray-800/50 rounded-lg border border-gray-700 p-6 text-center">
                                            <Search className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                                            <p className="text-gray-400 text-sm">No courses found for "{mobileSearchQuery}"</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Mobile Authentication Section */}
                            <div className="mt-8 pt-8 border-t border-gray-700">
                                {auth.user ? (
                                    <div className="space-y-4">
                                        <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
                                            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center overflow-hidden">
                                                {auth.user.avatar ? (
                                                    <img 
                                                        src={auth.user.avatar} 
                                                        alt={auth.user.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <span className="text-white font-semibold">
                                                        {auth.user.name.charAt(0).toUpperCase()}
                                                    </span>
                                                )}
                                            </div>
                                            <div>
                                                <div className="text-white font-medium">{auth.user.name}</div>
                                                <div className="text-gray-400 text-sm">{auth.user.email}</div>
                                            </div>
                                        </div>
                                        <Link
                                            href="/dashboard"
                                            className="flex items-center space-x-3 p-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            <User className="w-5 h-5" />
                                            <span className="font-medium">Dashboard</span>
                                        </Link>
                                        <Link
                                            href="/settings/profile"
                                            className="flex items-center space-x-3 p-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            <Settings className="w-5 h-5" />
                                            <span className="font-medium">Settings</span>
                                        </Link>
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="flex items-center space-x-3 p-3 text-gray-300 hover:text-red-400 hover:bg-gray-800/50 rounded-lg transition-all duration-200 w-full"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            <LogOut className="w-5 h-5" />
                                            <span className="font-medium">Logout</span>
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        <Link
                                            href="/login"
                                            className="flex items-center justify-center space-x-2 p-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200 border border-gray-600"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            <LogIn className="w-5 h-5" />
                                            <span className="font-medium">Login</span>
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="flex items-center justify-center space-x-2 p-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            <UserPlus className="w-5 h-5" />
                                            <span className="font-medium">Register</span>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

export default ModernHeader;
