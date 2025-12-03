<?php

namespace App\Http\Controllers\Admin;

use App\Enums\GameStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\CreateGameRequest;
use App\Http\Resources\GameResource;
use App\Models\Club;
use App\Models\Game;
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

        $user = $request->user();
        if($user === null) abort(403);

        if (Session::has('selected_club_id')) {
            $clubId = Session::get('selected_club_id');
            $club = $user->clubs()->where('clubs.id', $clubId)->first();
            if ($club === null) {
                abort(403, 'You do not have access to the selected club.');
            }
        }else {
            /** @var Club $club */
            $club = $user->getDefaultClub();
        }


        $games = $club->games()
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
    public function store(CreateGameRequest $request)
    {
           $user = $request->user();
            if ($user === null) abort(403);

            $data = $request->validated();

            $club = $user->clubs()->where('uuid', $data['clubUuid'])->firstOrFail();

            $club->games()->create([
                'location_id' => $data['location'],
                'schedule' => Carbon::parse($data['schedule']),
                'available_slots' => $data['slots'],
            ]);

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
