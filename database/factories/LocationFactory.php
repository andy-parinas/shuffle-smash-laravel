<?php

namespace Database\Factories;

use App\Models\Club;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories.Factory<\App\Models\Location>
 */
class LocationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $states = ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT'];

        return [
            'name' => $this->faker->streetName(),
            'street' => $this->faker->streetAddress(),
            'suburb' => $this->faker->city(),
            'state' => $this->faker->randomElement($states),
            'postcode' => (int) $this->faker->regexify('[0-9]{4}'),
            'country' => 'Australia',
            'user_id' => User::factory(),
        ];
    }
}
