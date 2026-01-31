<?php

namespace App\Http\Controllers;

use App\Http\Resources\GameResource;
use App\Models\Game;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PlayGameController extends Controller
{
    public function index(Request $request, string $uniqueKey)
    {
        $game = Game::where('unique_key', '=', $uniqueKey)
                    ->with('players')
                    ->with('courts.players')
                    ->firstOrFail();

        return Inertia::render('game/play-game', [
            'game' => GameResource::make($game)
        ]);
    }
}
