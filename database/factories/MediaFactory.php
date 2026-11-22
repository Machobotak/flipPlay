<?php

namespace Database\Factories;

use App\Models\Media;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Media>
 */
class MediaFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->unique()->sentence(3),
            'type' => fake()->randomElement(['anime', 'movie', 'series']),
            'genre' => fake()->randomElement(['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Romance']),
            'studio' => fake()->company(),
            'total_episodes' => fake()->numberBetween(1, 500),
            'synopsis' => fake()->paragraph(),
        ];
    }
}
