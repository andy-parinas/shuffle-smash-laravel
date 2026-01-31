<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
use App\Models\Club;
use App\Models\Location;
use InvalidArgumentException;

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
        $allocatedSlots = $this->faker->numberBetween(20, 25);
        $availableSlots = $this->faker->numberBetween(5, 10);
        return [
            'schedule' => $this->faker->dateTimeBetween('+1 day', '+1 month'),
            'status' => $this->faker->numberBetween(0, 2),
            'allocated_slots' => $allocatedSlots,
            'available_slots' => $availableSlots,
            'num_of_courts' => 4,
            'unique_key' => Str::random(16),
            'details' => $this->faker->paragraph()
        ];
    }

    public function withFullPlayers(int $slots): Factory
    {
        if($slots <= 0) {
            throw new InvalidArgumentException("slots must be greater than 0");
        }

        return $this->state(function(array $attributes) use ($slots){
            return [
                'allocated_slots' => $slots,
                'available_slots' => 0
            ];
        });
    }
}
