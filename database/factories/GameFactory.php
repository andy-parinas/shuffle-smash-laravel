<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
use App\Models\Club;
use App\Models\Location;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Game>
 */
class GameFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'location' => $this->faker->city(),
            'schedule' => $this->faker->dateTimeBetween('+1 day', '+1 month'),
            'status' => $this->faker->numberBetween(0, 2),
            'available_slots' => $this->faker->numberBetween(5, 50),
            'unique_key' => Str::random(10),
            'club_id' => Club::factory(),
            'location_id' => Location::factory()
        ];
    }
}
