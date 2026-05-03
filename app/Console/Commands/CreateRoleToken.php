<?php

namespace App\Console\Commands;

use App\Models\RoleToken;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

class CreateRoleToken extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'role-token:create {role : The role name} {--limit= : Optional usage limit}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Create a new role-based registration token';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $role = $this->argument('role');
        $limit = $this->option('limit');

        // Validate role exists
        $validRoles = ['admin', 'editeur', 'reviewer', 'auteur', 'viewer'];
        if (!in_array($role, $validRoles)) {
            $this->error("Invalid role. Valid roles are: " . implode(', ', $validRoles));
            return 1;
        }

        // Create the token
        $token = Str::random(32);
        
        RoleToken::create([
            'token' => $token,
            'role_name' => $role,
            'uses_limit' => $limit ? (int) $limit : null,
            'used_count' => 0,
            'is_active' => true,
        ]);

        $this->info("✅ Role token created successfully!");
        $this->info("Role: <fg=green>{$role}</>");
        $this->info("Token: <fg=yellow>{$token}</>");
        if ($limit) {
            $this->info("Usage limit: {$limit}");
        } else {
            $this->info("Usage limit: Unlimited");
        }

        return 0;
    }
}
