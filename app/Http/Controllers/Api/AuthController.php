<?php

namespace App\Http\Controllers\Api;

use App\Auth\JwtService;
use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Models\JwtRevokedToken;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Symfony\Component\HttpFoundation\Response;

class AuthController extends Controller
{
    public function __construct(protected JwtService $jwt) {}

    /**
     * Register a new user and return an access token.
     */
    public function register(RegisterRequest $request): JsonResponse
    {
        $user = User::create($request->validated());

        return response()->json([
            'message' => 'Registrasi berhasil.',
            'token' => $this->jwt->issue($user),
            'user' => new UserResource($user),
        ], Response::HTTP_CREATED);
    }

    /**
     * Authenticate a user and return an access token.
     */
    public function login(LoginRequest $request): JsonResponse
    {
        $user = User::query()->where('email', $request->validated('email'))->first();

        if ($user === null || ! Hash::check($request->validated('password'), $user->password)) {
            return response()->json([
                'message' => 'Email atau password salah.',
            ], Response::HTTP_UNAUTHORIZED);
        }

        return response()->json([
            'message' => 'Login berhasil.',
            'token' => $this->jwt->issue($user),
            'user' => new UserResource($user),
        ]);
    }

    /**
     * Revoke the current access token.
     */
    public function logout(Request $request): JsonResponse
    {
        $payload = $this->jwt->parse($request->bearerToken());

        if ($payload !== null && isset($payload->jti, $payload->exp)) {
            JwtRevokedToken::updateOrCreate(
                ['jti' => $payload->jti],
                ['expires_at' => Carbon::createFromTimestamp($payload->exp)],
            );
        }

        return response()->json([
            'message' => 'Logout berhasil.',
        ]);
    }

    /**
     * Return the currently authenticated user.
     */
    public function me(Request $request): UserResource
    {
        return new UserResource($request->user());
    }
}
