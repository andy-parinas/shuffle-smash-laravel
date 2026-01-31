<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class PlayGameController extends Controller
{
    public function index()
    {
        return Inertia::render('game/play-game');
    }
}
