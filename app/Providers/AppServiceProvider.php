<?php

namespace App\Providers;

use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::define('admin',    fn($user) => $user->hasRole('admin'));
        Gate::define('editeur',  fn($user) => $user->hasAnyRole(['editeur', 'reviewer']));
        Gate::define('auteur',   fn($user) => $user->hasRole('auteur'));
        Gate::define('reviewer', fn($user) => $user->hasRole('reviewer'));
        //
    }
}