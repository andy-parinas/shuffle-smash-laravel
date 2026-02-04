<?php

use App\Models\Court;
use App\Models\Game;
use App\Models\Player;

test('can add players to court', function () {

    $game = Game::factory()->create();

    $players = Player::factory()->count(4)->create();

    $game->players()->attach($players->pluck('id')->toArray());

    $court = Court::factory()->for($game)->create();

    $payload = [
        'players' => $players->pluck('id')->toArray()
    ];

    $response = $this->withHeaders([
        'Accept' => 'application/json',
    ])->post("/api/court/{$court->unique_key}/players", $payload);

    $response->assertStatus(200);
    expect($court->players)->toHaveCount(4);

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
