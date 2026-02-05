<?php

use App\Http\Controllers\Admin\GameController;
use App\Http\Controllers\Admin\PlayerController;
use App\Http\Controllers\Api\CourtPlayerController;
use App\Http\Controllers\Api\LocationController;
use App\Http\Controllers\PlayGameController;
use App\Http\Controllers\SessionController;
use App\Http\Middleware\ResolveClubContext;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('admin/dashboard', function () {
        return Inertia::render('dashboard');
    })->name('admin.dashboard');

    // GAMES
    Route::get('admin/games', [GameController::class, 'index'])->name('admin.games.index');
    Route::post('admin/games', [GameController::class, 'store'])->name('admin.games.store');
    Route::get('admin/games/create', [GameController::class, 'create'])->name('admin.games.create');
    Route::get('admin/games/{uniqueKey}', [GameController::class, 'show'])->name('admin.games.show');
    Route::post('admin/games/{uniqueKey}/courts', [GameController::class, 'courts'])->name('admin.games.courts');
    Route::post('admin/games/{uniqueKey}/slots', [GameController::class, 'slots'])->name('admin.games.slots');

    // GAME PLAYERS
    Route::get('admin/games/{uniqueKey}/players', [GameController::class, 'players'])->name('admin.games.players.get');
    Route::post('admin/games/{uniqueKey}/players', [GameController::class, 'addPlayer'])->name('admin.games.players.add');
    Route::delete('admin/games/{uniqueKey}/players/{uuid}', [GameController::class, 'removePlayer'])->name('admin.games.players.remove');


    // PLAYERS
    Route::get('admin/players', [PlayerController::class, 'index'])->name('admin.players.index');
    Route::get('admin/players/create', [PlayerController::class, 'create'])->name('admin.players.create');
    Route::post('admin/players', [PlayerController::class, 'store'])->name('admin.players.store');

    //SESSION
    Route::post('/session/club', [SessionController::class, 'clubStore'])
        ->name('session.club.store');
});


Route::get('game/{uniqueKey}', [PlayGameController::class, 'index']);

Route::prefix('api')->name('api.')->group(function(){

    Route::middleware(['auth'])->group(function() {
        Route::get('club/{clubUuid}/locations', [LocationController::class, 'index'])->name('club.locations.index');
        Route::post('club/{clubUuid}/locations', [LocationController::class, 'store'])->name('club.locations.store');
    });

    Route::post('court/{court}/players', [CourtPlayerController::class, 'store'])->name('court.players.store');
    Route::post('court/{court}/players/remove', [CourtPlayerController::class, 'remove'])->name('court.players.remove');

});

require __DIR__.'/settings.php';
