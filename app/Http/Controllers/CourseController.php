<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CourseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $courses = Course::where('is_published', true)
            ->select('id', 'title', 'slug', 'description', 'price', 'image_path')
            ->get();

        return response()->json($courses);
    }

    /**
     * Search courses
     */
    public function search(Request $request)
    {
        $query = $request->get('query', '');
        
        if (empty($query)) {
            return response()->json([]);
        }

        $courses = Course::search($query)
            ->where('is_published', true)
            ->get()
            ->map(function ($course) {
                return [
                    'id' => $course->id,
                    'title' => $course->title,
                    'slug' => $course->slug,
                    'description' => $course->description,
                    'price' => $course->price,
                    'image_path' => $course->image_path,
                ];
            });

        return response()->json($courses);
    }

    /**
     * Display academic and competitive courses
     */
    public function academic()
    {
        $academicCourses = Course::where('is_published', true)
            ->whereIn('title', ['Indian Polity', 'English Grammar', 'Modern History'])
            ->select('id', 'title', 'slug', 'description', 'price', 'image_path')
            ->get();

        return Inertia::render('Courses/Academic', [
            'courses' => $academicCourses,
            'category' => 'Academic & Competitive',
            'description' => 'Master your competitive exams with our comprehensive academic courses designed for UPSC, SSC, and other government examinations.'
        ]);
    }

    /**
     * Display AI courses
     */
    public function ai()
    {
        $aiCourses = Course::where('is_published', true)
            ->where('title', 'like', '%AI%')
            ->select('id', 'title', 'slug', 'description', 'price', 'image_path')
            ->get();

        return Inertia::render('Courses/AI', [
            'courses' => $aiCourses,
            'category' => 'Artificial Intelligence',
            'description' => 'Unlock the power of Artificial Intelligence with our cutting-edge courses designed for students, aspirants, and professionals.'
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Course $course)
    {
        if (!$course->is_published) {
            abort(404);
        }

        $course->load('modules.lessons');

        return Inertia::render('Courses/CourseDetail', [
            'course' => $course
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
