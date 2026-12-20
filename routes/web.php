<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn () => view('flipplay.index'))->name('home');
Route::get('/login', fn () => view('flipplay.auth.login'))->name('login');
Route::get('/register', fn () => view('flipplay.auth.register'))->name('register');
Route::get('/collection', fn () => view('flipplay.collection'))->name('collection');
Route::get('/studio', fn () => view('flipplay.studio'))->name('studio');
