<?php

namespace App\Http\Controllers;

use App\Models\Game;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PlayGameController extends Controller
{
    public function index(Request $request, string $uniqueKey)
    {
        $game = Game::where('unique_key', '=', $uniqueKey)
                    ->with('players')
                    ->firstOrFail();


        dd($game->id, $game->players);

        return Inertia::render('game/play-game');
    }
}
