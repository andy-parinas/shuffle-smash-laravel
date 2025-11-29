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
        $players = Player::factory(20)->create();

        User::all()->each(function (User $user) {
            Location::factory()
                ->count(5)
                ->for($user)
                ->create();
        });

        // 2️⃣ Create Clubs and attach random players
        Club::factory(5)
            ->create()
            ->each(function (Club $club, $index) use ($players, $user, $users) {
                // Each club has between 5–10 players
                $club->players()->attach(
                    $players->random(rand(5, 10))->pluck('id')->toArray()
                );

                $club->users()->attach($user->id, ['is_active' => true, 'is_default' => $index === 0]);
                $club->users()->attach(
                    $users->random(rand(1, 3))->pluck('id')->toArray()
                );


                // Create games per club and assign random location
                Game::factory(3)
                    ->for($club) // assign this game to the club
                    ->state(function () use ($club, $user) {
                        $location = $user->locations()->inRandomOrder()->first();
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
