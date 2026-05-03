<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;

class RoleToken extends Model
{
    protected $fillable = [
        'token',
        'role_name',
        'uses_limit',
        'used_count',
        'is_active',
        'expires_at',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'expires_at' => 'datetime',
    ];

    /**
     * Find a valid token by string
     */
    public static function findValidToken($tokenString)
    {
        return self::where('token', $tokenString)
            ->where('is_active', true)
            ->where(function ($query) {
                $query->whereNull('expires_at')
                    ->orWhere('expires_at', '>', now());
            })
            ->where(function ($query) {
                $query->whereNull('uses_limit')
                    ->orWhereRaw('used_count < uses_limit');
            })
            ->first();
    }

    /**
     * Increment usage count
     */
    public function incrementUsage()
    {
        $this->increment('used_count');
    }

    /**
     * Create a new token with 12-hour expiration
     */
    public static function createForRole($roleName, $useLimit = null)
    {
        return self::create([
            'token' => self::generateUniqueToken(),
            'role_name' => $roleName,
            'uses_limit' => $useLimit,
            'used_count' => 0,
            'is_active' => true,
            'expires_at' => now()->addHours(12),
        ]);
    }

    /**
     * Generate a unique token
     */
    private static function generateUniqueToken()
    {
        do {
            $token = \Illuminate\Support\Str::random(32);
        } while (self::where('token', $token)->exists());
        
        return $token;
    }

    /**
     * Check if token is expired
     */
    public function isExpired()
    {
        return $this->expires_at && $this->expires_at->isPast();
    }

    /**
     * Check if token has reached usage limit
     */
    public function hasReachedLimit()
    {
        return $this->uses_limit && $this->used_count >= $this->uses_limit;
    }

    /**
     * Check if token is still valid
     */
    public function isValid()
    {
        return $this->is_active && !$this->isExpired() && !$this->hasReachedLimit();
    }
}
