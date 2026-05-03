<?php

namespace App\Http\Controllers;

use App\Models\RoleToken;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class TokenController extends Controller
{
    /**
     * Get all tokens for admin
     */
    public function index()
    {
        $tokens = RoleToken::orderBy('created_at', 'desc')->get();
        
        return response()->json([
            'tokens' => $tokens->map(function ($token) {
                return [
                    'id' => $token->id,
                    'token' => $token->token,
                    'role_name' => $token->role_name,
                    'uses_limit' => $token->uses_limit,
                    'used_count' => $token->used_count,
                    'is_active' => $token->is_active,
                    'expires_at' => $token->expires_at,
                    'is_expired' => $token->isExpired(),
                    'is_valid' => $token->isValid(),
                    'created_at' => $token->created_at,
                ];
            }),
        ]);
    }

    /**
     * Create a new token
     */
    public function create(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'role_name' => 'required|string|in:admin,editeur,reviewer,auteur,viewer',
            'uses_limit' => 'nullable|integer|min:1',
        ]);

        $token = RoleToken::createForRole(
            $validated['role_name'],
            $validated['uses_limit'] ?? null
        );

        return response()->json([
            'success' => true,
            'message' => 'Token créé avec succès',
            'token' => [
                'id' => $token->id,
                'token' => $token->token,
                'role_name' => $token->role_name,
                'expires_at' => $token->expires_at,
                'uses_limit' => $token->uses_limit,
            ],
        ]);
    }

    /**
     * Deactivate a token
     */
    public function deactivate(RoleToken $token): JsonResponse
    {
        $token->update(['is_active' => false]);

        return response()->json([
            'success' => true,
            'message' => 'Token désactivé',
        ]);
    }

    /**
     * Delete a token
     */
    public function delete(RoleToken $token): JsonResponse
    {
        $token->delete();

        return response()->json([
            'success' => true,
            'message' => 'Token supprimé',
        ]);
    }
}
