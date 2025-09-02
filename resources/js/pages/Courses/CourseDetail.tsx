import React, { useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { 
    ArrowLeft, 
    BookOpen, 
    Clock, 
    Users, 
    Star, 
    IndianRupee, 
    Play,
    CheckCircle,
    Award,
    Download,
    Globe
} from 'lucide-react';
import { gsap } from 'gsap';
import ModernLayout from '../../layouts/ModernLayout';

interface Module {
    id: number;
    title: string;
    lessons: Lesson[];
}

interface Lesson {
    id: number;
    title: string;
    duration: string;
}

interface Course {
    id: number;
    title: string;
    slug: string;
    description: string;
    price: string;
    image_path: string;
    modules: Module[];
}

interface CourseDetailProps {
    course: Course;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ course }) => {
    const heroRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // GSAP animations for page load
        const tl = gsap.timeline();
        
        tl.fromTo('.course-header', 
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
        )
        .fromTo('.course-sidebar', 
            { opacity: 0, x: 30 },
            { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' }, 
            '-=0.5'
        )
        .fromTo('.course-content', 
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 
            '-=0.3'
        );
    }, []);

    const totalLessons = course.modules?.reduce((total, module) => total + (module.lessons?.length || 0), 0) || 0;
    const estimatedDuration = Math.ceil(totalLessons * 1.5); // Estimate 1.5 hours per lesson

    return (
        <ModernLayout>
            <div className="min-h-screen bg-black text-white">
                {/* Hero Section */}
                <section className="relative py-12 bg-gradient-to-br from-blue-900/20 via-black to-purple-900/20">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-purple-500/5" />
                    
                    <div className="relative max-w-7xl mx-auto px-6" ref={heroRef}>
                        {/* Back Button */}
                        <div className="course-header mb-8">
                            <Link 
                                href="/"
                                className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-300"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                <span>Back to Courses</span>
                            </Link>
                        </div>

                        {/* Course Header */}
                        <div className="course-header grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Course Info */}
                            <div className="lg:col-span-2">
                                <div className="flex items-center space-x-2 mb-4">
                                    <span className="px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-400 text-sm font-semibold">
                                        Course
                                    </span>
                                    <div className="flex items-center space-x-1 text-yellow-400">
                                        <Star className="w-4 h-4 fill-current" />
                                        <span className="text-sm font-semibold">4.8</span>
                                        <span className="text-gray-500 text-sm">(2,156 reviews)</span>
                                    </div>
                                </div>
                                
                                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                    {course.title}
                                </h1>
                                
                                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                                    {course.description}
                                </p>

                                {/* Course Stats */}
                                <div className="flex flex-wrap gap-6 text-sm text-gray-400">
                                    <div className="flex items-center space-x-2">
                                        <Clock className="w-5 h-5" />
                                        <span>{estimatedDuration} hours</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <BookOpen className="w-5 h-5" />
                                        <span>{totalLessons} lessons</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Users className="w-5 h-5" />
                                        <span>2,156 students</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Globe className="w-5 h-5" />
                                        <span>English, Hindi</span>
                                    </div>
                                </div>
                            </div>

                            {/* Course Sidebar */}
                            <div className="course-sidebar">
                                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sticky top-6">
                                    {/* Course Preview */}
                                    <div className="relative h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl overflow-hidden mb-6">
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <button className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300">
                                                <Play className="w-8 h-8 text-white ml-1" />
                                            </button>
                                        </div>
                                        <div className="absolute bottom-4 left-4 right-4">
                                            <div className="text-sm text-white/80 mb-1">Preview this course</div>
                                            <div className="text-xs text-white/60">2:30 min intro</div>
                                        </div>
                                    </div>

                                    {/* Price */}
                                    <div className="text-center mb-6">
                                        <div className="flex items-center justify-center space-x-1 mb-2">
                                            <IndianRupee className="w-8 h-8 text-blue-400" />
                                            <span className="text-4xl font-bold text-white">
                                                {parseInt(course.price).toLocaleString('en-IN')}
                                            </span>
                                        </div>
                                        <div className="text-sm text-gray-400">One-time payment • Lifetime access</div>
                                    </div>

                                    {/* CTA Buttons */}
                                    <div className="space-y-3 mb-6">
                                        <button className="w-full px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-300">
                                            Enroll Now
                                        </button>
                                        <button className="w-full px-6 py-4 border border-gray-700 hover:border-gray-600 text-gray-300 hover:text-white font-semibold rounded-xl transition-colors duration-300">
                                            Add to Wishlist
                                        </button>
                                    </div>

                                    {/* Course Includes */}
                                    <div>
                                        <h3 className="font-semibold mb-4 text-white">This course includes:</h3>
                                        <div className="space-y-3 text-sm text-gray-300">
                                            <div className="flex items-center space-x-3">
                                                <CheckCircle className="w-5 h-5 text-green-400" />
                                                <span>Lifetime access</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <CheckCircle className="w-5 h-5 text-green-400" />
                                                <span>Mobile and desktop access</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <CheckCircle className="w-5 h-5 text-green-400" />
                                                <span>Certificate of completion</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <CheckCircle className="w-5 h-5 text-green-400" />
                                                <span>30-day money-back guarantee</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <CheckCircle className="w-5 h-5 text-green-400" />
                                                <span>Downloadable resources</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Course Content */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-6" ref={contentRef}>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Main Content */}
                            <div className="lg:col-span-2 course-content">
                                {/* Course Curriculum */}
                                <div className="mb-12">
                                    <h2 className="text-3xl font-bold mb-8 text-white">Course Curriculum</h2>
                                    
                                    {course.modules && course.modules.length > 0 ? (
                                        <div className="space-y-4">
                                            {course.modules.map((module, moduleIndex) => (
                                                <div key={module.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                                                    <div className="p-6 border-b border-gray-800">
                                                        <h3 className="text-xl font-semibold text-white mb-2">
                                                            Module {moduleIndex + 1}: {module.title}
                                                        </h3>
                                                        <div className="text-sm text-gray-400">
                                                            {module.lessons?.length || 0} lessons
                                                        </div>
                                                    </div>
                                                    
                                                    {module.lessons && module.lessons.length > 0 && (
                                                        <div className="divide-y divide-gray-800">
                                                            {module.lessons.map((lesson, lessonIndex) => (
                                                                <div key={lesson.id} className="p-4 hover:bg-gray-800/50 transition-colors duration-200">
                                                                    <div className="flex items-center justify-between">
                                                                        <div className="flex items-center space-x-3">
                                                                            <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                                                                                <Play className="w-4 h-4 text-gray-400" />
                                                                            </div>
                                                                            <span className="text-gray-300">{lesson.title}</span>
                                                                        </div>
                                                                        <span className="text-sm text-gray-500">{lesson.duration || '15 min'}</span>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 text-center">
                                            <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                                            <h3 className="text-lg font-semibold text-gray-400 mb-2">Curriculum Coming Soon</h3>
                                            <p className="text-gray-500">The detailed curriculum for this course will be available shortly.</p>
                                        </div>
                                    )}
                                </div>

                                {/* What You'll Learn */}
                                <div className="mb-12">
                                    <h2 className="text-3xl font-bold mb-8 text-white">What You'll Learn</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {[
                                            'Comprehensive understanding of core concepts',
                                            'Practical application through real-world examples',
                                            'Industry best practices and standards',
                                            'Hands-on experience with projects',
                                            'Problem-solving techniques',
                                            'Current trends and future developments'
                                        ].map((item, index) => (
                                            <div key={index} className="flex items-start space-x-3">
                                                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                                                <span className="text-gray-300">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Requirements */}
                                <div>
                                    <h2 className="text-3xl font-bold mb-8 text-white">Requirements</h2>
                                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                                        <ul className="space-y-3 text-gray-300">
                                            <li>• Basic understanding of the subject area</li>
                                            <li>• Dedication to complete the course</li>
                                            <li>• Internet connection for online content</li>
                                            <li>• Willingness to practice and apply concepts</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar Content */}
                            <div className="course-content">
                                {/* Instructor */}
                                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
                                    <h3 className="text-xl font-bold mb-4 text-white">Instructor</h3>
                                    <div className="flex items-center space-x-4 mb-4">
                                        <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                                            <span className="text-white font-bold text-xl">EE</span>
                                        </div>
                                        <div>
                                            <div className="font-semibold text-white">EnvoEdu Team</div>
                                            <div className="text-sm text-gray-400">Expert Educators</div>
                                        </div>
                                    </div>
                                    <p className="text-gray-300 text-sm">
                                        Our expert team of educators brings years of experience in their respective fields, 
                                        ensuring you receive the highest quality education.
                                    </p>
                                </div>

                                {/* Course Stats */}
                                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                                    <h3 className="text-xl font-bold mb-4 text-white">Course Stats</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-400">Students Enrolled</span>
                                            <span className="text-white font-semibold">2,156</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-400">Average Rating</span>
                                            <div className="flex items-center space-x-1">
                                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                                <span className="text-white font-semibold">4.8</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-400">Completion Rate</span>
                                            <span className="text-white font-semibold">94%</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-400">Last Updated</span>
                                            <span className="text-white font-semibold">Sep 2025</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </ModernLayout>
    );
};

export default CourseDetail;
