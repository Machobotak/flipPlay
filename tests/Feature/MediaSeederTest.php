<?php

namespace Tests\Feature;

use App\Models\Media;
use Database\Seeders\MediaSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class MediaSeederTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');
        Http::preventStrayRequests();
    }

    public function test_seeder_stores_covers_and_can_run_twice(): void
    {
        Http::fake(['*' => Http::response('image', 200, ['Content-Type' => 'image/jpeg'])]);

        $this->seed(MediaSeeder::class);
        $this->seed(MediaSeeder::class);

        $this->assertDatabaseCount('media', 18);
        $this->assertCount(18, Storage::disk('public')->files('media'));
        Storage::disk('public')->assertExists(Media::firstWhere('title', 'Inception')->thumbnail);
    }

    public function test_seeder_keeps_media_when_covers_cannot_be_downloaded(): void
    {
        Http::fake(['*' => Http::response('', 404)]);

        $this->seed(MediaSeeder::class);

        $this->assertDatabaseCount('media', 18);
        $this->assertSame(18, Media::whereNull('thumbnail')->count());
    }
}
