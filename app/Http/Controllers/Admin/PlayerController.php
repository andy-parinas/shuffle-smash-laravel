<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\PlayerResource;
use App\Models\Player;
use Illuminate\Http\Request;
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
}
