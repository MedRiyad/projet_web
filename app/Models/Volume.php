<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Volume extends Model
{
    protected $fillable = [
        'titre',
        'annee',
        'numero'
    ];

    public function articles() {
        return $this->hasMany(Article::class);
    }
}