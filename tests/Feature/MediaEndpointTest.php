<?php

namespace Tests\Feature;

use App\Auth\JwtService;
use App\Models\Media;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MediaEndpointTest extends TestCase
{
    use RefreshDatabase;

    private function creatorToken(): string
    {
        return app(JwtService::class)->issue(
            User::factory()->create(['role' => 'creator'])
        );
    }

    public function test_index_returns_paginated_media(): void
    {
        Media::factory()->count(3)->create();

        $this->getJson('/api/media')
            ->assertOk()
            ->assertJsonCount(3, 'data')
            ->assertJsonStructure([
                'data' => [['id', 'title', 'type', 'genre', 'users_count']],
                'meta',
                'links',
            ]);
    }

    public function test_index_can_search_media_by_title(): void
    {
        Media::factory()->create(['title' => 'One Piece']);
        Media::factory()->create(['title' => 'Naruto']);

        $this->getJson('/api/media?search=Naruto')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'Naruto');
    }

    public function test_genres_returns_distinct_sorted_genres(): void
    {
        Media::factory()->create(['genre' => 'Romance']);
        Media::factory()->create(['genre' => 'Action']);
        Media::factory()->create(['genre' => 'Action']);

        $this->getJson('/api/media/genres')
            ->assertOk()
            ->assertExactJson(['data' => ['Action', 'Romance']]);
    }

    public function test_index_filters_by_type_and_genre(): void
    {
        Media::factory()->create(['title' => 'Naruto', 'type' => 'anime', 'genre' => 'Action']);
        Media::factory()->create(['title' => 'Dune', 'type' => 'movie', 'genre' => 'Sci-Fi']);

        $this->getJson('/api/media?type=movie&genre=Sci-Fi')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'Dune');
    }

    public function test_show_returns_media_with_users(): void
    {
        $media = Media::factory()->create();
        $user = User::factory()->create();
        $user->media()->attach($media->id);

        $this->getJson("/api/media/{$media->id}")
            ->assertOk()
            ->assertJsonPath('data.id', $media->id)
            ->assertJsonPath('data.users.0.id', $user->id);
    }

    public function test_store_creates_media(): void
    {
        $payload = [
            'title' => 'Attack on Titan',
            'type' => 'anime',
            'genre' => 'Action',
            'studio' => 'MAPPA',
            'total_episodes' => 87,
        ];

        $this->withToken($this->creatorToken())->postJson('/api/media', $payload)
            ->assertCreated()
            ->assertJsonPath('data.title', 'Attack on Titan');

        $this->assertDatabaseHas('media', ['title' => 'Attack on Titan']);
    }

    public function test_store_requires_title(): void
    {
        $this->withToken($this->creatorToken())->postJson('/api/media', [
            'type' => 'anime',
            'genre' => 'Action',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('title');
    }

    public function test_store_rejects_duplicate_title(): void
    {
        Media::factory()->create(['title' => 'Naruto']);

        $this->withToken($this->creatorToken())->postJson('/api/media', [
            'title' => 'Naruto',
            'type' => 'anime',
            'genre' => 'Action',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('title');
    }

    public function test_update_modifies_media(): void
    {
        $media = Media::factory()->create(['title' => 'Naruto']);

        $this->withToken($this->creatorToken())->patchJson("/api/media/{$media->id}", ['title' => 'Naruto Shippuden'])
            ->assertOk()
            ->assertJsonPath('data.title', 'Naruto Shippuden');
    }

    public function test_update_clears_optional_fields_sent_empty(): void
    {
        $media = Media::factory()->create([
            'studio' => 'MAPPA',
            'total_episodes' => 12,
            'synopsis' => 'Sinopsis lama.',
        ]);

        $this->withToken($this->creatorToken())->post("/api/media/{$media->id}", [
            '_method' => 'PUT',
            'studio' => '',
            'total_episodes' => '',
            'synopsis' => '',
        ])->assertOk();

        $this->assertDatabaseHas('media', [
            'id' => $media->id,
            'studio' => null,
            'total_episodes' => null,
            'synopsis' => null,
        ]);
    }

    public function test_store_returns_indonesian_message_for_missing_genre(): void
    {
        $this->withToken($this->creatorToken())->postJson('/api/media', [
            'title' => 'Naruto',
            'type' => 'anime',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['genre' => 'Genre wajib diisi.']);
    }

    public function test_destroy_deletes_media(): void
    {
        $media = Media::factory()->create();

        $this->withToken($this->creatorToken())->deleteJson("/api/media/{$media->id}")->assertNoContent();

        $this->assertDatabaseMissing('media', ['id' => $media->id]);
    }
}
