<?php

namespace Database\Seeders;

use App\Models\Player;
use App\Models\Game;
use App\Models\Club;
use App\Models\Court;
use App\Models\Location;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Sequence;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $users = User::factory(5)->create();

        $user = User::firstOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Test User',
                'password' => 'password',
                'email_verified_at' => now(),
            ]
        );

         // 1️⃣ Create Players
        $players = Player::factory(30)->create();

        User::all()->each(function (User $user) {
            Location::factory()
                ->count(5)
                ->for($user)
                ->create();
        });

         // Create games per club and assign random location
        Game::factory(15)
            ->withFullPlayers(21)
            ->create()
            ->each(function (Game $game) use ($players) {

                $numberOfPlayers = $game->allocated_slots - $game->available_slots;

                $game->players()->attach(
                    $players->take($numberOfPlayers)->pluck('id')->toArray()
                );

                Court::factory()->count($game->num_of_courts)
                           ->state(new Sequence(
                                fn ($sequence) => [
                                    'name' => 'Court ' . ($sequence->index + 1),
                                ]
                            ))
                            ->for($game)
                            ->create();


            });

    }
}
