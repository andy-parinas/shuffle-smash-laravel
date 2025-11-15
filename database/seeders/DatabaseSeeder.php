<?php

namespace Database\Seeders;

use App\Models\Player;
use App\Models\Game;
use App\Models\Club;
use App\Models\Location;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $user = User::firstOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Test User',
                'password' => 'password',
                'email_verified_at' => now(),
            ]
        );

         // 1️⃣ Create Players
        $players = Player::factory(20)->create();

        // 2️⃣ Create Clubs and attach random players
        Club::factory(5)
            ->create([
                'user_id' => $user->id
            ])
            ->each(function (Club $club) use ($players) {
                // Each club has between 5–10 players
                $club->players()->attach(
                    $players->random(rand(5, 10))->pluck('id')->toArray()
                );

                // Create 5 locations for the club
                $locations = Location::factory()
                    ->count(5)
                    ->for($club)
                    ->create();

                // Create games per club and assign random location
                Game::factory(3)
                    ->for($club) // assign this game to the club
                    ->state(function () use ($club) {
                        $location = $club->locations->random();
                        return [
                            'location_id' => $location->id
                        ];
                    })
                    ->create()
                    ->each(function (Game $game) use ($club) {
                        // Attach random players to each game
                        $game->players()->attach(
                            $club->players->random(rand(2, 4))->pluck('id')->toArray()
                        );
                    });
            });
    }
}
