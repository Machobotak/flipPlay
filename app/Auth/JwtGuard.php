<?php

namespace App\Auth;

use App\Models\JwtRevokedToken;
use Illuminate\Auth\GuardHelpers;
use Illuminate\Contracts\Auth\Guard;
use Illuminate\Contracts\Auth\UserProvider;
use Illuminate\Contracts\Container\Container;
use Illuminate\Http\Request;

class JwtGuard implements Guard
{
    use GuardHelpers;

    public function __construct(
        UserProvider $provider,
        protected Container $app,
        protected JwtService $jwt,
    ) {
        $this->provider = $provider;
    }

    /**
     * Get the currently authenticated user, resolved from the bearer token.
     *
     * Resolution is intentionally not cached because the guard instance is
     * shared across requests within a single application lifecycle.
     */
    public function user()
    {
        $payload = $this->jwt->parse($this->getBearerToken($this->request()));

        if ($payload === null) {
            return null;
        }

        if (isset($payload->jti) && JwtRevokedToken::query()->where('jti', $payload->jti)->exists()) {
            return null;
        }

        return $this->provider->retrieveById($payload->sub);
    }

    /**
     * Validate a user's credentials. Unused: login verifies credentials directly.
     *
     * @param  array<string, mixed>  $credentials
     */
    public function validate(array $credentials = []): bool
    {
        return false;
    }

    /**
     * The current request bound to the container.
     */
    protected function request(): Request
    {
        return $this->app->make('request');
    }

    /**
     * Extract the bearer token from the Authorization header.
     */
    protected function getBearerToken(Request $request): ?string
    {
        $header = $request->header('Authorization', '');

        if (preg_match('/Bearer\s+(\S+)/i', $header, $matches) === 1) {
            return $matches[1];
        }

        return null;
    }
}
