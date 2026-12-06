<?php

namespace Tests\Feature;

use App\Auth\JwtService;
use App\Models\Media;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AuthEndpointTest extends TestCase
{
    use RefreshDatabase;

    private function tokenFor(User $user): string
    {
        return app(JwtService::class)->issue($user);
    }

    public function test_register_creates_user_with_default_role_and_token(): void
    {
        $this->postJson('/api/auth/register', [
            'name' => 'Budi',
            'email' => 'budi@flipplay.test',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
        ])
            ->assertCreated()
            ->assertJsonPath('user.email', 'budi@flipplay.test')
            ->assertJsonPath('user.role', 'user')
            ->assertJsonStructure(['token', 'user' => ['id', 'name', 'email', 'role']]);

        $this->assertDatabaseHas('users', ['email' => 'budi@flipplay.test', 'role' => 'user']);
    }

    public function test_register_ignores_role_from_request(): void
    {
        $this->postJson('/api/auth/register', [
            'name' => 'Budi',
            'email' => 'budi@flipplay.test',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
            'role' => 'creator',
        ])->assertCreated();

        $this->assertDatabaseHas('users', ['email' => 'budi@flipplay.test', 'role' => 'user']);
    }

    public function test_login_returns_token_and_rejects_wrong_password(): void
    {
        User::factory()->create(['email' => 'login@flipplay.test']);

        $this->postJson('/api/auth/login', [
            'email' => 'login@flipplay.test',
            'password' => 'password',
        ])
            ->assertOk()
            ->assertJsonStructure(['token']);

        $this->postJson('/api/auth/login', [
            'email' => 'login@flipplay.test',
            'password' => 'wrong',
        ])->assertUnauthorized();
    }

    public function test_me_requires_token_and_returns_authenticated_user(): void
    {
        $user = User::factory()->create(['role' => 'creator']);

        $this->getJson('/api/auth/me')->assertUnauthorized();

        $this->withToken($this->tokenFor($user))
            ->getJson('/api/auth/me')
            ->assertOk()
            ->assertJsonPath('data.email', $user->email)
            ->assertJsonPath('data.role', 'creator');
    }

    public function test_logout_revokes_the_token(): void
    {
        $user = User::factory()->create();
        $token = $this->tokenFor($user);

        $this->withToken($token)->postJson('/api/auth/logout')->assertOk();

        $this->withToken($token)->getJson('/api/auth/me')->assertUnauthorized();
    }

    public function test_creator_studio_rejects_user_role(): void
    {
        $user = User::factory()->create(['role' => 'user']);

        $this->withToken($this->tokenFor($user))
            ->postJson('/api/media', [
                'title' => 'Bleach',
                'type' => 'anime',
                'genre' => 'Action',
            ])
            ->assertForbidden();
    }

    public function test_creator_studio_allows_creator_role_with_thumbnail_upload(): void
    {
        Storage::fake('public');

        $creator = User::factory()->create(['role' => 'creator']);

        $response = $this->withToken($this->tokenFor($creator))
            ->withHeader('Accept', 'application/json')
            ->post('/api/media', [
                'title' => 'Bleach',
                'type' => 'anime',
                'genre' => 'Action',
                'thumbnail' => UploadedFile::fake()->image('thumb.jpg'),
            ]);

        $response->assertCreated()
            ->assertJsonPath('data.title', 'Bleach')
            ->assertJsonStructure(['data' => ['thumbnail_url']]);

        $this->assertNotNull($response->json('data.thumbnail_url'));
        Storage::disk('public')->assertExists(Media::firstWhere('title', 'Bleach')->thumbnail);
    }
}
