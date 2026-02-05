<?php

use App\Enums\CourtStatus;
use App\Enums\GamePlayerStatus;
use App\Models\Court;
use App\Models\Game;
use App\Models\Player;


describe('Add Players Feature Test', function () {

    test('can add players to court', function () {

        $game = Game::factory()->create();

        $players = Player::factory()->count(4)->create();

        $game->players()->attach($players->pluck('id')->toArray(), ['status' => GamePlayerStatus::UNASSIGNED]);

        // Initially all players should have UNASSIGNED status in the game
        // Ensure no false positives for the test below
        $game->players->each(function (Player $player) {
            expect($player->pivot->status)->toBe(GamePlayerStatus::UNASSIGNED->value);
        });

        $court = Court::factory()->for($game)->create([
            'status' => CourtStatus::Open
        ]);

        $payload = [
            'players' => $players->pluck('id')->toArray()
        ];

        $response = $this->withHeaders([
            'Accept' => 'application/json',
        ])->post("/api/court/{$court->unique_key}/players", $payload);

        $response->assertStatus(200);


        // Get the latest state of the game from the database
        $game->refresh();

        // After adding players to the court, their status in the game should be updated to ASSIGNED
        $game->players->each(function (Player $player) {
            expect($player->pivot->status)->toBe(GamePlayerStatus::ASSIGNED->value);
        });

        $court->refresh();
        expect($court->status)->toBe(CourtStatus::Active)
            ->and($court->players)->toHaveCount(4);

    });

    test('cannot add players to court if players not exist', function(){

        $game = Game::factory()->create();

        $court = Court::factory()->for($game)->create();

        $payload = [
            'players' => [100, 200, 300, 400]
        ];

        $response = $this->withHeaders([
            'Accept' => 'application/json',
        ])->post("/api/court/{$court->unique_key}/players", $payload);

        $response->assertStatus(422);
        expect($court->players)->toHaveCount(0);
    });

    test('cannot add players from different game', function(){

        $wrongGame = Game::factory()->create();
        $game = Game::factory()->create();

        $wrongPlayers = Player::factory()->count(4)->create();

        $wrongGame->players()->attach($wrongPlayers->pluck('id')->toArray());

        $court = Court::factory()->for($game)->create();

        $payload = [
            'players' => $wrongPlayers->pluck('id')->toArray()
        ];

        $response = $this->withHeaders([
            'Accept' => 'application/json',
        ])->post("/api/court/{$court->unique_key}/players", $payload);

        $response->assertStatus(422);
        expect($court->players)->toHaveCount(0);

    });

});


describe('Remove Players Feature Test', function(){

    test('can remove players', function(){

        $game = Game::factory()->create();

        $players = Player::factory()->count(4)->create();

        $game->players()->attach($players->pluck('id')->toArray(),
            ['status' => GamePlayerStatus::ASSIGNED]);


        $court = Court::factory()->for($game)->create([
            'status' => CourtStatus::Active
        ]);

        $court->players()->attach($players->pluck('id')->toArray());

        $payload = [
            'players' => $players->pluck('id')->toArray()
        ];

        $response = $this->withHeaders([
            'Accept' => 'application/json',
        ])->post("/api/court/{$court->unique_key}/players/remove", $payload);


        $response->assertStatus(200);


        // Get the latest state of the game from the database
        $game->refresh();

        // After adding players to the court, their status in the game should be updated to ASSIGNED
        $game->players->each(function (Player $player) {
            expect($player->pivot->status)->toBe(GamePlayerStatus::UNASSIGNED->value);
        });

        $court->refresh();
        expect($court->status)->toBe(CourtStatus::Open)
            ->and($court->players)->toHaveCount(0);

    });

    test('cannot remove players to court if players not exist', function(){

        $game = Game::factory()->create();

        $players = Player::factory()->count(4)->create();

        $court = Court::factory()->for($game)->create([
            'status' => CourtStatus::Active
        ]);

        $court->players()->attach($players->pluck('id')->toArray());

        $payload = [
            'players' => [100, 200, 300, 400]
        ];

        $response = $this->withHeaders([
            'Accept' => 'application/json',
        ])->post("/api/court/{$court->unique_key}/players/remove", $payload);

        $response->assertStatus(422);

        $court->refresh();
        expect($court->status)->toBe(CourtStatus::Active)
            ->and($court->players)->toHaveCount(4);
    });

    test('cannot remove players from different game', function(){

        $wrongGame = Game::factory()->create();
        $game = Game::factory()->create();

        $wrongPlayers = Player::factory()->count(4)->create();
        $players = Player::factory()->count(4)->create();


        $wrongGame->players()->attach($wrongPlayers->pluck('id')->toArray());

        $court = Court::factory()->for($game)->create([
            'status' => CourtStatus::Active
        ]);
        $court->players()->attach($players->pluck('id')->toArray());


        $payload = [
            'players' => $wrongPlayers->pluck('id')->toArray()
        ];

        $response = $this->withHeaders([
            'Accept' => 'application/json',
        ])->post("/api/court/{$court->unique_key}/players/remove", $payload);

        $response->assertStatus(422);

        $court->refresh();
        expect($court->status)->toBe(CourtStatus::Active)
            ->and($court->players)->toHaveCount(4);

    });

});
