<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\CreatePlayerRequest;
use App\Http\Resources\PlayerResource;
use App\Models\Player;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PlayerController extends Controller
{
    public function index(Request $request)
    {
        $players = Player::query()
            ->orderBy('created_at', 'desc')
            ->paginate(config()->integer('data.page_size'));

        return Inertia::render('admin/players/player-list', [
            'results' => PlayerResource::collection($players)
        ]);
    }

    public function create(Request $request)
    {

        return Inertia::render('admin/players/player-create');
    }

    public function store(CreatePlayerRequest $request)
    {
        Player::create([
            ...$request->all(),
            'uuid' =>  (string) Str::uuid()
        ]);

        return redirect()->route('admin.players.index');

    }
}
