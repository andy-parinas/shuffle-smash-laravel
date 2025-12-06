<?php

namespace App\Http\Controllers\Admin;

use App\Enums\GameStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\CreateGameRequest;
use App\Http\Resources\GameResource;
use App\Http\Resources\PlayerResource;
use App\Models\Club;
use App\Models\Game;
use App\Models\Player;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Str;
use Inertia\Inertia;

class GameController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {

        $games = Game::query()
            ->orderBy('created_at', 'desc')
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
    public function store(CreateGameRequest $request)
    {
           $user = $request->user();
            if ($user === null) abort(403);

            $data = $request->validated();

            Game::create([
                'schedule' => Carbon::parse($data['schedule']),
                'allocated_slots' => $data['allocated_slots'],
                'available_slots' => $data['allocated_slots'],
                'num_of_courts' => $data['num_of_courts'],
                'status' => GameStatus::Scheduled
            ]);


            return redirect()->route('admin.games.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, string $uniqueKey)
    {
        $user = $this->getAuthenticatedUser($request);

        $game = Game::with('players')
            ->where('unique_key', $uniqueKey)->firstOrFail();


        $gamePlayerIds = $game->players->pluck('id')->toArray();

        $players = Player::whereNotIn('id', $gamePlayerIds)->get();

        return Inertia::render('admin/games/game-show', [
            'game' => GameResource::make($game),
            'allPlayers' => PlayerResource::collection($players)
        ]);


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
