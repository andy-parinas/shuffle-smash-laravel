<?php

namespace Database\Seeders;

use App\Models\Player;
use App\Models\Game;
use App\Models\Club;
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
        $clubs = Club::factory(5)
            ->create([
                'user_id' => $user->id
            ])
            ->each(function (Club $club) use ($players) {
                // Each club has between 5–10 players
                $club->players()->attach(
                    $players->random(rand(5, 10))->pluck('id')->toArray()
                );
            });

        // 3️⃣ Create Games for each Club
        $clubs->each(function (Club $club) use ($players) {
            Game::factory(3)
                ->for($club) // assign this game to the club
                ->create()
                ->each(function (Game $game) use ($players) {
                    // Attach random players to each game
                    $game->players()->attach(
                        $players->random(rand(3, 8))->pluck('id')->toArray()
                    );
                });
        });
    }
}
