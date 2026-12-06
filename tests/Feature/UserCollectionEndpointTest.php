<?php

namespace Tests\Feature;

use App\Auth\JwtService;
use App\Models\Media;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserCollectionEndpointTest extends TestCase
{
    use RefreshDatabase;

    private function tokenFor(User $user): string
    {
        return app(JwtService::class)->issue($user);
    }

    public function test_index_shows_user_media_collection(): void
    {
        $user = User::factory()->create();
        $media = Media::factory()->create();
        $user->media()->attach($media->id);

        $this->getJson("/api/users/{$user->id}/collection")
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', $media->id);
    }

    public function test_store_adds_media_to_collection(): void
    {
        $user = User::factory()->create();
        $media = Media::factory()->create();

        $this->withToken($this->tokenFor($user))
            ->postJson("/api/users/{$user->id}/collection", ['media_id' => $media->id])
            ->assertCreated()
            ->assertJsonPath('data.id', $media->id);

        $this->assertDatabaseHas('media_user', [
            'user_id' => $user->id,
            'media_id' => $media->id,
        ]);
    }

    public function test_store_rejects_duplicate_collection_entry(): void
    {
        $user = User::factory()->create();
        $media = Media::factory()->create();
        $user->media()->attach($media->id);

        $this->withToken($this->tokenFor($user))
            ->postJson("/api/users/{$user->id}/collection", ['media_id' => $media->id])
            ->assertStatus(409);
    }

    public function test_store_validates_media_id(): void
    {
        $user = User::factory()->create();

        $this->withToken($this->tokenFor($user))
            ->postJson("/api/users/{$user->id}/collection", ['media_id' => 999])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('media_id');
    }

    public function test_store_requires_authentication(): void
    {
        $user = User::factory()->create();
        $media = Media::factory()->create();

        $this->postJson("/api/users/{$user->id}/collection", ['media_id' => $media->id])
            ->assertUnauthorized();

        $this->assertDatabaseMissing('media_user', [
            'user_id' => $user->id,
            'media_id' => $media->id,
        ]);
    }

    public function test_store_rejects_other_users_collection(): void
    {
        $owner = User::factory()->create();
        $intruder = User::factory()->create();
        $media = Media::factory()->create();

        $this->withToken($this->tokenFor($intruder))
            ->postJson("/api/users/{$owner->id}/collection", ['media_id' => $media->id])
            ->assertForbidden();

        $this->assertDatabaseMissing('media_user', [
            'user_id' => $owner->id,
            'media_id' => $media->id,
        ]);
    }

    public function test_destroy_removes_media_from_collection(): void
    {
        $user = User::factory()->create();
        $media = Media::factory()->create();
        $user->media()->attach($media->id);

        $this->withToken($this->tokenFor($user))
            ->deleteJson("/api/users/{$user->id}/collection/{$media->id}")
            ->assertOk();

        $this->assertDatabaseMissing('media_user', [
            'user_id' => $user->id,
            'media_id' => $media->id,
        ]);
    }

    public function test_destroy_requires_authentication(): void
    {
        $user = User::factory()->create();
        $media = Media::factory()->create();
        $user->media()->attach($media->id);

        $this->deleteJson("/api/users/{$user->id}/collection/{$media->id}")
            ->assertUnauthorized();

        $this->assertDatabaseHas('media_user', [
            'user_id' => $user->id,
            'media_id' => $media->id,
        ]);
    }

    public function test_destroy_rejects_other_users_collection(): void
    {
        $owner = User::factory()->create();
        $intruder = User::factory()->create();
        $media = Media::factory()->create();
        $owner->media()->attach($media->id);

        $this->withToken($this->tokenFor($intruder))
            ->deleteJson("/api/users/{$owner->id}/collection/{$media->id}")
            ->assertForbidden();

        $this->assertDatabaseHas('media_user', [
            'user_id' => $owner->id,
            'media_id' => $media->id,
        ]);
    }

    public function test_destroy_returns_not_found_when_media_not_in_collection(): void
    {
        $user = User::factory()->create();
        $media = Media::factory()->create();

        $this->withToken($this->tokenFor($user))
            ->deleteJson("/api/users/{$user->id}/collection/{$media->id}")
            ->assertNotFound();
    }
}
