import React, { useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowLeft, BookOpen, Clock, Users, Star, IndianRupee } from 'lucide-react';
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

interface AcademicProps {
    courses: Course[];
    category: string;
    description: string;
}

const Academic: React.FC<AcademicProps> = ({ courses, category, description }) => {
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

        // Course card hover animations
        const cards = document.querySelectorAll('.course-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, { 
                    y: -8, 
                    boxShadow: '0 25px 50px rgba(59, 130, 246, 0.15)', 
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
    }, []);

    return (
        <ModernLayout>
            <div className="min-h-screen bg-black text-white">
                {/* Hero Section */}
                <section className="relative py-20 bg-gradient-to-br from-blue-900/20 via-black to-purple-900/20">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-purple-500/5" />
                    
                    <div className="relative max-w-7xl mx-auto px-6" ref={heroRef}>
                        {/* Back Button */}
                        <div className="page-header mb-8">
                            <Link 
                                href="/"
                                className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-300"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                <span>Back to Home</span>
                            </Link>
                        </div>

                        {/* Page Header */}
                        <div className="page-header text-center mb-16">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500/10 rounded-full mb-6">
                                <BookOpen className="w-8 h-8 text-blue-400" />
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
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
                            {courses.map((course, index) => (
                                <Link 
                                    key={course.id}
                                    href={`/courses/${course.slug}`}
                                    className="course-card group block"
                                >
                                    <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300">
                                        {/* Course Image */}
                                        <div className="relative h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                            <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
                                                <div className="flex items-center space-x-1 text-yellow-400">
                                                    <Star className="w-4 h-4 fill-current" />
                                                    <span className="text-sm font-semibold">4.8</span>
                                                </div>
                                            </div>
                                            
                                            {/* Course Icon */}
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-16 h-16 bg-blue-500/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-blue-500/30">
                                                    <BookOpen className="w-8 h-8 text-blue-400" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Course Content */}
                                        <div className="p-6">
                                            <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-blue-400 transition-colors duration-300">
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
                                                        <span>12 weeks</span>
                                                    </div>
                                                    <div className="flex items-center space-x-1">
                                                        <Users className="w-4 h-4" />
                                                        <span>2.1k students</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Price and CTA */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-1">
                                                    <IndianRupee className="w-5 h-5 text-blue-400" />
                                                    <span className="text-2xl font-bold text-white">
                                                        {parseInt(course.price).toLocaleString('en-IN')}
                                                    </span>
                                                </div>
                                                <div className="text-blue-400 group-hover:text-blue-300 font-semibold">
                                                    Explore →
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Empty State */}
                        {courses.length === 0 && (
                            <div className="text-center py-16">
                                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <BookOpen className="w-8 h-8 text-gray-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-300 mb-2">No courses available</h3>
                                <p className="text-gray-500">Check back soon for new courses in this category.</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Call to Action */}
                <section className="py-20 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
                    <div className="max-w-4xl mx-auto text-center px-6">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Ready to Excel in Your Exams?
                        </h2>
                        <p className="text-xl text-gray-300 mb-8">
                            Join thousands of successful students who achieved their dreams with our courses.
                        </p>
                        <Link 
                            href="/"
                            className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-300"
                        >
                            <BookOpen className="w-5 h-5 mr-2" />
                            Browse All Courses
                        </Link>
                    </div>
                </section>
            </div>
        </ModernLayout>
    );
};

export default Academic;
