<?php

namespace Database\Seeders;

use App\Models\Media;
use App\Models\User;
use Illuminate\Database\Seeder;

class MediaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $media = collect([
            [
                'title' => 'One Piece',
                'type' => 'anime',
                'genre' => 'Adventure',
                'studio' => 'Toei Animation',
                'total_episodes' => 1100,
                'synopsis' => 'Perjalanan Monkey D. Luffy menemukan One Piece.',
            ],
            [
                'title' => 'Naruto',
                'type' => 'anime',
                'genre' => 'Action',
                'studio' => 'Studio Pierrot',
                'total_episodes' => 720,
                'synopsis' => 'Kisah Naruto Uzumaki menjadi Hokage.',
            ],
            [
                'title' => 'Attack on Titan',
                'type' => 'anime',
                'genre' => 'Action',
                'studio' => 'MAPPA',
                'total_episodes' => 87,
                'synopsis' => 'Perjuangan manusia melawan raksasa.',
            ],
        ])->map(fn (array $attributes) => Media::firstOrCreate(
            ['title' => $attributes['title']],
            $attributes
        ));

        $users = User::query()->take(2)->get();

        if ($users->isEmpty()) {
            return;
        }

        $users->each(
            fn (User $user) => $user->media()->syncWithoutDetaching(
                $media->random(min(2, $media->count()))->pluck('id')->all()
            )
        );
    }
}
