<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{
    protected $fillable = [
        'module_id',
        'title',
        'type',
        'video_url',
        'content',
        'order',
    ];

    public function module()
    {
        return $this->belongsTo(Module::class);
    }
}
