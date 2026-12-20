<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\UserCollectionController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register'])->name('auth.register');
    Route::post('login', [AuthController::class, 'login'])->name('auth.login');
});

Route::get('media', [MediaController::class, 'index'])->name('media.index');
Route::get('media/genres', [MediaController::class, 'genres'])->name('media.genres');
Route::get('media/{media}', [MediaController::class, 'show'])->name('media.show');

Route::apiResource('users', UserController::class)->only(['index', 'show']);

Route::get('users/{user}/collection', [UserCollectionController::class, 'index'])->name('users.collection.index');

// Authenticated routes (JWT via auth:api)
Route::middleware('auth:api')->group(function () {
    Route::post('auth/logout', [AuthController::class, 'logout'])->name('auth.logout');
    Route::get('auth/me', [AuthController::class, 'me'])->name('auth.me');

    // Only the collection owner may change it
    Route::post('users/{user}/collection', [UserCollectionController::class, 'store'])->name('users.collection.store');
    Route::delete('users/{user}/collection/{media}', [UserCollectionController::class, 'destroy'])->name('users.collection.destroy');

    // Creator Studio — creator role only
    Route::middleware('role:creator')->group(function () {
        Route::post('media', [MediaController::class, 'store'])->name('media.store');
        Route::put('media/{media}', [MediaController::class, 'update'])->name('media.update');
        Route::patch('media/{media}', [MediaController::class, 'update'])->name('media.update.patch');
        Route::delete('media/{media}', [MediaController::class, 'destroy'])->name('media.destroy');
    });
});
