<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    protected $fillable = [
        'user_id',
        'titre',
        'abstract',
        'fichier_pdf',
        'statut',
        'volume_id'
    ];

    public function auteur() {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function reviews() {
        return $this->hasMany(Review::class);
    }

    public function volume() {
        return $this->belongsTo(Volume::class);
    }
}