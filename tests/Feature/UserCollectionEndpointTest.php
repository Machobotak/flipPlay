<?php

namespace Tests\Feature;

use App\Models\Media;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserCollectionEndpointTest extends TestCase
{
    use RefreshDatabase;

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

        $this->postJson("/api/users/{$user->id}/collection", ['media_id' => $media->id])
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

        $this->postJson("/api/users/{$user->id}/collection", ['media_id' => $media->id])
            ->assertStatus(409);
    }

    public function test_store_validates_media_id(): void
    {
        $user = User::factory()->create();

        $this->postJson("/api/users/{$user->id}/collection", ['media_id' => 999])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('media_id');
    }

    public function test_destroy_removes_media_from_collection(): void
    {
        $user = User::factory()->create();
        $media = Media::factory()->create();
        $user->media()->attach($media->id);

        $this->deleteJson("/api/users/{$user->id}/collection/{$media->id}")
            ->assertOk();

        $this->assertDatabaseMissing('media_user', [
            'user_id' => $user->id,
            'media_id' => $media->id,
        ]);
    }

    public function test_destroy_returns_not_found_when_media_not_in_collection(): void
    {
        $user = User::factory()->create();
        $media = Media::factory()->create();

        $this->deleteJson("/api/users/{$user->id}/collection/{$media->id}")
            ->assertNotFound();
    }
}
