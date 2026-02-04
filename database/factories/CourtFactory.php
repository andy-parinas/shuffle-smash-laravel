<?php

namespace Database\Factories;

use App\Enums\CourtStatus;
use App\Models\Game;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Court>
 */
class CourtFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'unique_key' => Str::random(64),
            'name' => $this->faker->word(),
            'status' => CourtStatus::Open,
            'game_id' => Game::factory()
        ];
    }
}
