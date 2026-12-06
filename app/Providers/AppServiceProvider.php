<?php

namespace App\Providers;

use App\Auth\JwtGuard;
use App\Auth\JwtService;
use Illuminate\Support\Facades\Auth;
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
        Auth::extend('jwt', function ($app, string $name, array $config): JwtGuard {
            return new JwtGuard(
                Auth::createUserProvider($config['provider'] ?? null),
                $app,
                $app->make(JwtService::class),
            );
        });
    }
}
