<?php

namespace App\Auth;

use App\Models\User;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Illuminate\Support\Str;

class JwtService
{
    /**
     * Issue a signed JWT for the given user.
     */
    public function issue(User $user): string
    {
        $now = now();

        $payload = [
            'iss' => config('app.url'),
            'sub' => $user->getAuthIdentifier(),
            'iat' => $now->getTimestamp(),
            'exp' => $now->getTimestamp() + ((int) config('jwt.ttl') * 60),
            'jti' => (string) Str::uuid(),
        ];

        return JWT::encode($payload, $this->secret(), config('jwt.algo'));
    }

    /**
     * Decode and validate a JWT, returning its payload or null when invalid.
     */
    public function parse(?string $token): ?object
    {
        if ($token === null) {
            return null;
        }

        try {
            return JWT::decode($token, new Key($this->secret(), config('jwt.algo')));
        } catch (\Throwable) {
            return null;
        }
    }

    /**
     * The signing secret.
     */
    public function secret(): string
    {
        return (string) config('jwt.secret');
    }
}
