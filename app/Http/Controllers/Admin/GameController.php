<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\GameResource;
use App\Models\Game;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GameController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {

        $user = $request->user();
        if($user === null) abort(403);

        $games = $user->games()
            ->with(['location'])
            ->orderBy('schedule', 'desc')
            ->paginate(config()->integer('data.page_size'));

        return Inertia::render('admin/games/game-list', [
            'results' => GameResource::collection($games)
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $user = $request->user();
        if($user === null) abort(403);

        $clubs = $user->clubs;

        return Inertia::render('admin/games/game-create', [
            'clubs' => $clubs
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //    $user = $request->user();
        //     if ($user === null) abort(403);

        //     // Validate input (adjust rules to match your Game model)
        //     $data = $request->validate([
        //         'schedule' => 'required|date',
        //         'home_club_id' => 'required|exists:clubs,id',
        //         'away_club_id' => 'required|exists:clubs,id|different:home_club_id',
        //         'venue' => 'nullable|string|max:255',
        //     ]);

        //     $user->games()->create($data);

            return redirect()->route('admin.games.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, string $uniqueKey)
    {
        $user = $this->getAuthenticatedUser($request);

        $game = $user->games()->where('unique_key', $uniqueKey)->findOrFail();


        return Inertia::render();


    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Game $game)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Game $game)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Game $game)
    {
        //
    }
}
