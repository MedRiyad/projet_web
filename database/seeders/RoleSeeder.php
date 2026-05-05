<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        // Créer les rôles
        Role::create(['name' => 'admin']);
        Role::create(['name' => 'reviewer']);
        Role::create(['name' => 'auteur']);
        Role::create(['name' => 'viewer']);

        // Créer un compte admin par défaut
        $admin = User::create([
            'name' => 'Admin',
            'email' => 'admin@journal.com',
            'password' => Hash::make('password'),
        ]);
        $admin->assignRole('admin');

        // Créer un compte reviewer1
        $reviewer1 = User::create([
            'name' => 'reviewer1',
            'email' => 'reviewer1@journal.com',
            'password' => Hash::make('password'),
        ]);
        $reviewer1->assignRole('reviewer');
    }
}