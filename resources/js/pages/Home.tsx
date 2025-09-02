
import React, { useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { Compass, Network, BookOpen, Target, Trophy, RotateCcw } from 'lucide-react';
import { gsap } from 'gsap';
import Prism from '../components/Prism';
import PixelCard from '../components/PixelCard';
import ModernLayout from '../layouts/ModernLayout';

const Home = () => {
    const heroRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // GSAP animations for page load
        const tl = gsap.timeline();
        
        tl.fromTo('.headline', 
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
        )
        .fromTo('.path-cards', 
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 
            '-=0.5'
        )
        .fromTo('.login-link', 
            { opacity: 0 },
            { opacity: 1, duration: 0.5 }, 
            '-=0.3'
        );

        // Card hover animations
        const cards = document.querySelectorAll('.path-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, { 
                    y: -8, 
                    boxShadow: '0 20px 40px rgba(0,0,0,0.15)', 
                    duration: 0.3, 
                    ease: 'power2.out' 
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, { 
                    y: 0, 
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)', 
                    duration: 0.3, 
                    ease: 'power2.out' 
                });
            });
        });
    }, []);

    return (
        <ModernLayout>
            <div className="min-h-screen text-white font-sans">
                {/* Above the Fold - The Core Choice */}
                <section className="min-h-screen flex flex-col justify-center items-center px-6 relative" ref={heroRef}>
                {/* Prism Background Effect */}
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <Prism 
                        height={3}
                        baseWidth={4}
                        animationType="rotate"
                        glow={0.8}
                        noise={0}
                        transparent={true}
                        scale={4}
                        hueShift={200}
                        colorFrequency={0.8}
                        timeScale={0.3}
                        bloom={1}
                    />
                </div>
                
                <div className="max-w-6xl mx-auto text-center relative z-10">
                    {/* Main Headline */}
                    <h1 className="headline text-5xl md:text-7xl font-bold mb-16 tracking-tight">
                        What will you master?
                    </h1>

                    {/* The Two Paths */}
                    <div className="path-cards grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto" ref={cardsRef}>
                        {/* Academic Path Card */}
                        <Link href="/courses/academic">
                            <PixelCard variant="blue" className="path-card bg-gray-900 border border-gray-800 rounded-2xl cursor-pointer">
                                <div className="flex flex-col items-center text-center p-8 md:p-12 relative z-10">
                                    <div className="mb-6 p-4 rounded-full bg-blue-900/30 group-hover:bg-blue-800/40 transition-colors duration-300">
                                        <Compass className="h-8 w-8 text-blue-400" strokeWidth={1.5} />
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-blue-300">
                                        Academic & Competitive
                                    </h2>
                                    <p className="text-gray-400 text-lg leading-relaxed">
                                        Structured learning paths for exams and academic excellence.
                                    </p>
                                </div>
                            </PixelCard>
                        </Link>

                        {/* AI Path Card */}
                        <Link href="/courses/ai">
                            <PixelCard variant="purple" className="path-card bg-gray-900 border border-gray-800 rounded-2xl cursor-pointer">
                                <div className="flex flex-col items-center text-center p-8 md:p-12 relative z-10">
                                    <div className="mb-6 p-4 rounded-full bg-purple-900/30 group-hover:bg-purple-800/40 transition-colors duration-300">
                                        <Network className="h-8 w-8 text-purple-400" strokeWidth={1.5} />
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-purple-300">
                                        Artificial<br />Intelligence
                                    </h2>
                                    <p className="text-gray-400 text-lg leading-relaxed">
                                        Supercharge your potential with the power of AI, don't let AI replace you.
                                    </p>
                                </div>
                            </PixelCard>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Below the Fold - How It Works */}
            <section className="py-24 bg-gray-900/50">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-semibold mb-4">How It Works</h2>
                        <p className="text-gray-400 text-lg">Three simple steps to success</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Step 1 */}
                        <div className="text-center">
                            <div className="mb-6 mx-auto w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center">
                                <RotateCcw className="h-7 w-7 text-gray-300" strokeWidth={1.5} />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-200">Choose Your Path</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Select the learning track that aligns with your goals and interests.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="text-center">
                            <div className="mb-6 mx-auto w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center">
                                <BookOpen className="h-7 w-7 text-gray-300" strokeWidth={1.5} />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-200">Master the Material</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Engage with expert-led video lessons and structured content.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="text-center">
                            <div className="mb-6 mx-auto w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center">
                                <Trophy className="h-7 w-7 text-gray-300" strokeWidth={1.5} />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-200">Achieve Your Goal</h3>
                            <p className="text-gray-400 leading-relaxed">
                                Apply your knowledge and track your progress towards success.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonial Section */}
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <blockquote className="text-2xl md:text-3xl font-light leading-relaxed text-gray-200 mb-8">
                        "The structure was exactly what I needed to ace my entrance exam."
                    </blockquote>
                    <cite className="text-gray-400 text-lg not-italic">
                        — Priya S., Competitive Exam Prep
                    </cite>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-800 py-12">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="mb-6 md:mb-0">
                            <h3 className="text-xl font-semibold text-gray-200">EnvoEdu</h3>
                        </div>
                        <div className="flex space-x-8 text-sm text-gray-400">
                            <Link href="/about" className="hover:text-white transition-colors">About</Link>
                            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
                            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </footer>
            </div>
        </ModernLayout>
    );
};

export default Home;
