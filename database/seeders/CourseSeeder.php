<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class CourseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $courses = [
            [
                'title' => 'Indian Polity',
                'slug' => 'indian-polity',
                'description' => 'Comprehensive course covering the Indian Constitution, governance structure, political system, and fundamental rights. Perfect for UPSC, state PSC, and other competitive examinations. Learn about Parliament, Judiciary, Executive, and Federal structure of India.',
                'price' => 2999.00,
                'image_path' => 'courses/indian-polity.jpg',
                'is_published' => true,
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'title' => 'English Grammar',
                'slug' => 'english-grammar',
                'description' => 'Master English Grammar from basics to advanced level. Covers tenses, voice, narration, prepositions, articles, and sentence formation. Ideal for competitive exams, interviews, and improving communication skills.',
                'price' => 1999.00,
                'image_path' => 'courses/english-grammar.jpg',
                'is_published' => true,
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'title' => 'Modern History',
                'slug' => 'modern-history',
                'description' => 'Complete coverage of Indian Modern History from 1857 to Independence. Includes freedom struggle, colonial policies, important personalities, and major events. Essential for UPSC Mains and Prelims preparation.',
                'price' => 2499.00,
                'image_path' => 'courses/modern-history.jpg',
                'is_published' => true,
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'title' => 'AI for Students',
                'slug' => 'ai-for-students',
                'description' => 'Introduction to Artificial Intelligence designed specifically for students. Learn AI fundamentals, machine learning basics, and practical applications. Includes hands-on projects and real-world examples to enhance learning.',
                'price' => 3999.00,
                'image_path' => 'courses/ai-for-students.jpg',
                'is_published' => true,
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'title' => 'AI for Aspirants',
                'slug' => 'ai-for-aspirants',
                'description' => 'Advanced AI course for competitive exam aspirants. Covers AI in governance, policy making, and its impact on society. Learn about ChatGPT, machine learning applications, and future of AI in various sectors.',
                'price' => 4499.00,
                'image_path' => 'courses/ai-for-aspirants.jpg',
                'is_published' => true,
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'title' => 'AI For Professionals',
                'slug' => 'ai-for-professionals',
                'description' => 'Professional-level AI course covering advanced machine learning, deep learning, neural networks, and enterprise AI solutions. Includes case studies, industry applications, and certification preparation.',
                'price' => 7999.00,
                'image_path' => 'courses/ai-for-professionals.jpg',
                'is_published' => true,
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
        ];

        DB::table('courses')->insert($courses);
    }
}
