<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $fillable = [
        'article_id',
        'user_id',
        'commentaire',
        'decision'
    ];

    public function article() {
        return $this->belongsTo(Article::class);
    }

    public function reviewer() {
        return $this->belongsTo(User::class, 'user_id');
    }
}