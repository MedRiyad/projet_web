<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\ArticleController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EditeurController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PublicationController;
use App\Http\Controllers\ReviewerController;
use App\Http\Controllers\VolumeController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// 1. Public Routes
Route::get('/', function () {
    return redirect()->route('login');
});

Route::get('/publications', [PublicationController::class, 'index'])->name('publications');

// 2. Protected Routes
Route::middleware(['auth', 'verified'])->group(function () {
    
    // Dashboard & Notifications
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::post('/notifications/read', [DashboardController::class, 'markAsRead'])->name('notifications.read');

    // Profile (Standard Breeze Routes)
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Article Management
    Route::resource('articles', ArticleController::class);
    Route::get('/mes-articles', [ArticleController::class, 'index'])->name('mes-articles');
    Route::post('/articles/{article}/corriger', [ArticleController::class, 'corriger'])->name('articles.corriger');

    // Editeur Routes
    Route::get('/editeur', [EditeurController::class, 'index'])->name('editeur.index');
    Route::post('/editeur/assign/{article}', [EditeurController::class, 'assignReviewer'])->name('editeur.assign');

    // Reviewer Routes
    Route::get('/reviews', [ReviewerController::class, 'index'])->name('reviewer.index');
    Route::post('/reviews/{review}/evaluer', [ReviewerController::class, 'evaluer'])->name('reviewer.evaluer');

    // Admin Routes
    Route::prefix('admin')->name('admin.')->group(function () {
        Route::get('/', [AdminController::class, 'index'])->name('index');
        Route::post('/decision/{article}', [AdminController::class, 'decision'])->name('decision');
        
        // Admin User Management
        Route::get('/users', [AdminController::class, 'users'])->name('users');
        Route::get('/users/create', [AdminController::class, 'createUser'])->name('users.create');
        Route::post('/users', [AdminController::class, 'storeUser'])->name('users.store');
        Route::get('/users/{user}/edit', [AdminController::class, 'editUser'])->name('users.edit');
        Route::patch('/users/{user}/edit', [AdminController::class, 'updateUser'])->name('users.update');
        Route::patch('/users/{user}/role', [AdminController::class, 'updateRole'])->name('users.role');
        Route::delete('/users/{user}', [AdminController::class, 'destroyUser'])->name('users.destroy');

        // Token Management
        Route::get('/tokens', [\App\Http\Controllers\TokenController::class, 'index'])->name('tokens');
        Route::post('/tokens/create', [\App\Http\Controllers\TokenController::class, 'create'])->name('tokens.create');
        Route::post('/tokens/{token}/deactivate', [\App\Http\Controllers\TokenController::class, 'deactivate'])->name('tokens.deactivate');
        Route::delete('/tokens/{token}', [\App\Http\Controllers\TokenController::class, 'delete'])->name('tokens.delete');
    });

    // Volume Management
    Route::resource('volumes', VolumeController::class)->only(['index', 'store', 'destroy']);
    Route::post('/volumes/assign/{article}', [VolumeController::class, 'assignArticle'])->name('volumes.assign');

});

require __DIR__.'/auth.php';