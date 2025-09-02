import React, { useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowLeft, Brain, Clock, Users, Star, IndianRupee, Zap, Cpu } from 'lucide-react';
import { gsap } from 'gsap';
import ModernLayout from '../../layouts/ModernLayout';

interface Course {
    id: number;
    title: string;
    slug: string;
    description: string;
    price: string;
    image_path: string;
}

interface AIProps {
    courses: Course[];
    category: string;
    description: string;
}

const AI: React.FC<AIProps> = ({ courses, category, description }) => {
    const heroRef = useRef<HTMLDivElement>(null);
    const coursesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // GSAP animations for page load
        const tl = gsap.timeline();
        
        tl.fromTo('.page-header', 
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
        )
        .fromTo('.course-card', 
            { opacity: 0, y: 40 },
            { 
                opacity: 1, 
                y: 0, 
                duration: 0.6, 
                stagger: 0.2, 
                ease: 'power2.out' 
            }, 
            '-=0.5'
        );

        // Course card hover animations with purple theme
        const cards = document.querySelectorAll('.course-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, { 
                    y: -8, 
                    boxShadow: '0 25px 50px rgba(147, 51, 234, 0.15)', 
                    duration: 0.3, 
                    ease: 'power2.out' 
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, { 
                    y: 0, 
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)', 
                    duration: 0.3, 
                    ease: 'power2.out' 
                });
            });
        });

        // Floating animation for AI icons
        gsap.to('.floating-icon', {
            y: -10,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut',
            stagger: 0.3
        });
    }, []);

    const getCourseIcon = (title: string) => {
        if (title.includes('Students')) return Brain;
        if (title.includes('Aspirants')) return Zap;
        if (title.includes('Professionals')) return Cpu;
        return Brain;
    };

    const getCourseLevel = (title: string) => {
        if (title.includes('Students')) return 'Beginner';
        if (title.includes('Aspirants')) return 'Intermediate';
        if (title.includes('Professionals')) return 'Advanced';
        return 'All Levels';
    };

    return (
        <ModernLayout>
            <div className="min-h-screen bg-black text-white">
                {/* Hero Section */}
                <section className="relative py-20 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-blue-500/5" />
                    
                    {/* Floating AI Elements */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="floating-icon absolute top-20 left-10 w-8 h-8 text-purple-400/30">
                            <Brain className="w-full h-full" />
                        </div>
                        <div className="floating-icon absolute top-40 right-20 w-6 h-6 text-blue-400/30">
                            <Cpu className="w-full h-full" />
                        </div>
                        <div className="floating-icon absolute bottom-40 left-20 w-10 h-10 text-purple-300/20">
                            <Zap className="w-full h-full" />
                        </div>
                    </div>
                    
                    <div className="relative max-w-7xl mx-auto px-6" ref={heroRef}>
                        {/* Back Button */}
                        <div className="page-header mb-8">
                            <Link 
                                href="/"
                                className="inline-flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors duration-300"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                <span>Back to Home</span>
                            </Link>
                        </div>

                        {/* Page Header */}
                        <div className="page-header text-center mb-16">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-500/10 rounded-full mb-6">
                                <Brain className="w-8 h-8 text-purple-400" />
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                                {category}
                            </h1>
                            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                                {description}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Courses Grid */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-6" ref={coursesRef}>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {courses.map((course, index) => {
                                const CourseIcon = getCourseIcon(course.title);
                                const level = getCourseLevel(course.title);
                                
                                return (
                                    <Link 
                                        key={course.id}
                                        href={`/courses/${course.slug}`}
                                        className="course-card group block"
                                    >
                                        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300">
                                            {/* Course Image */}
                                            <div className="relative h-48 bg-gradient-to-br from-purple-500/20 to-blue-500/20 overflow-hidden">
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                                
                                                {/* Level Badge */}
                                                <div className="absolute top-4 left-4 bg-purple-600/80 backdrop-blur-sm rounded-full px-3 py-1">
                                                    <span className="text-sm font-semibold text-white">{level}</span>
                                                </div>
                                                
                                                {/* Rating */}
                                                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
                                                    <div className="flex items-center space-x-1 text-yellow-400">
                                                        <Star className="w-4 h-4 fill-current" />
                                                        <span className="text-sm font-semibold">4.9</span>
                                                    </div>
                                                </div>
                                                
                                                {/* Course Icon */}
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <div className="w-16 h-16 bg-purple-500/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-purple-500/30 group-hover:scale-110 transition-transform duration-300">
                                                        <CourseIcon className="w-8 h-8 text-purple-400" />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Course Content */}
                                            <div className="p-6">
                                                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-purple-400 transition-colors duration-300">
                                                    {course.title}
                                                </h3>
                                                
                                                <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                                                    {course.description}
                                                </p>

                                                {/* Course Meta */}
                                                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                                                    <div className="flex items-center space-x-4">
                                                        <div className="flex items-center space-x-1">
                                                            <Clock className="w-4 h-4" />
                                                            <span>8-16 weeks</span>
                                                        </div>
                                                        <div className="flex items-center space-x-1">
                                                            <Users className="w-4 h-4" />
                                                            <span>1.5k students</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Price and CTA */}
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center space-x-1">
                                                        <IndianRupee className="w-5 h-5 text-purple-400" />
                                                        <span className="text-2xl font-bold text-white">
                                                            {parseInt(course.price).toLocaleString('en-IN')}
                                                        </span>
                                                    </div>
                                                    <div className="text-purple-400 group-hover:text-purple-300 font-semibold">
                                                        Explore →
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Empty State */}
                        {courses.length === 0 && (
                            <div className="text-center py-16">
                                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Brain className="w-8 h-8 text-gray-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-300 mb-2">No AI courses available</h3>
                                <p className="text-gray-500">Check back soon for cutting-edge AI courses.</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* AI Features Section */}
                <section className="py-20 bg-gradient-to-r from-purple-900/10 to-blue-900/10">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Why Choose Our AI Courses?
                            </h2>
                            <p className="text-xl text-gray-300">
                                Stay ahead of the curve with industry-leading AI education.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center p-6 bg-gray-900/50 rounded-xl border border-gray-800">
                                <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Brain className="w-6 h-6 text-purple-400" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-white">Practical Learning</h3>
                                <p className="text-gray-400 text-sm">Hands-on projects with real-world applications and industry use cases.</p>
                            </div>

                            <div className="text-center p-6 bg-gray-900/50 rounded-xl border border-gray-800">
                                <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Zap className="w-6 h-6 text-blue-400" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-white">Latest Technology</h3>
                                <p className="text-gray-400 text-sm">Learn the most current AI tools and frameworks used in the industry.</p>
                            </div>

                            <div className="text-center p-6 bg-gray-900/50 rounded-xl border border-gray-800">
                                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Cpu className="w-6 h-6 text-green-400" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-white">Career Support</h3>
                                <p className="text-gray-400 text-sm">Get guidance on AI career paths and industry connections.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="py-20 bg-gradient-to-r from-purple-900/20 to-blue-900/20">
                    <div className="max-w-4xl mx-auto text-center px-6">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Ready to Master AI?
                        </h2>
                        <p className="text-xl text-gray-300 mb-8">
                            Don't let AI replace you - learn to harness its power and stay ahead.
                        </p>
                        <Link 
                            href="/"
                            className="inline-flex items-center px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-colors duration-300"
                        >
                            <Brain className="w-5 h-5 mr-2" />
                            Explore All Courses
                        </Link>
                    </div>
                </section>
            </div>
        </ModernLayout>
    );
};

export default AI;
