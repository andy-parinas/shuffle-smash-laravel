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
use Illuminate\Http\JsonResponse;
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

            $game = Game::create([
                'schedule' => Carbon::parse($data['schedule']),
                'allocated_slots' => $data['allocated_slots'],
                'available_slots' => $data['allocated_slots'],
                'num_of_courts' => $data['num_of_courts'],
                'status' => GameStatus::Scheduled,
                'details' => $data['details']
            ]);


            return redirect()->route('admin.games.show', [
                'uniqueKey' => $game->unique_key
            ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, string $uniqueKey)
    {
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

    public function players(Request $request, string $uniqueKey) : JsonResponse
    {
        $game = Game::with('players')
            ->where('unique_key', $uniqueKey)->firstOrFail();


        $gamePlayerIds = $game->players->pluck('id')->toArray();

        $players = Player::whereNotIn('id', $gamePlayerIds)->get();

        return response()->json( [
            'gamePlayers' => PlayerResource::collection($game->players),
            'allPlayers' => PlayerResource::collection($players)
        ], 200);
    }

    public function addPlayer(Request $request, string $uniqueKey)
    {
        $validated = $request->validate([
            'uuid' => ['required', 'string']
        ]);

        $game = Game::where('unique_key', $uniqueKey)->firstOrFail();

        $player = Player::where('uuid', $validated['uuid'])->firstOrFail(['id']);

        $game->players()->attach($player->id);
        if($game->available_slots > 0 ){
            $game->available_slots = $game->available_slots - 1;
            $game->save();
        }

        return response()->json([
            'player' => PlayerResource::make($player)
        ], 200);

    }

    public function removePlayer(Request $request, string $uniqueKey, string $uuid)
    {
        $game = Game::where('unique_key', $uniqueKey)->firstOrFail();

        $player = Player::where('uuid', $uuid)->firstOrFail();

        $game->players()->detach($player->id);

        if($game->available_slots <= $game->allocated_slots ){
            $game->available_slots = $game->available_slots + 1;
            $game->save();
        }
        $game->save();

        return response()->json([], 204);

    }

    public function slots(Request $request, string $uniqueKey)
    {
        $request->validate([
            'amount' => ['required', 'integer']
        ]);

        $game = Game::where('unique_key', $uniqueKey)->firstOrFail();

        $game->allocated_slots = $game->allocated_slots + $request->integer('amount');
        $game->available_slots = $game->available_slots + $request->integer('amount');

        $game->save();

        return response()->json([
            'game' => GameResource::make($game)
        ], 200);

    }


    public function courts(Request $request, string $uniqueKey)
    {
        $request->validate([
            'amount' => ['required', 'integer']
        ]);

        $game = Game::where('unique_key', $uniqueKey)->firstOrFail();

        $game->num_of_courts = $game->num_of_courts + $request->integer('amount');

        $game->save();

        return response()->json([
            'game' => GameResource::make($game)
        ], 200);


    }
}
