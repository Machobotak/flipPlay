<?php

use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\UserCollectionController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

Route::apiResource('media', MediaController::class)->parameters(['media' => 'media']);

Route::apiResource('users', UserController::class)->only(['index', 'show']);

Route::get('users/{user}/collection', [UserCollectionController::class, 'index'])->name('users.collection.index');
Route::post('users/{user}/collection', [UserCollectionController::class, 'store'])->name('users.collection.store');
Route::delete('users/{user}/collection/{media}', [UserCollectionController::class, 'destroy'])->name('users.collection.destroy');
