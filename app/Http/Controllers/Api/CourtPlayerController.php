<?php

namespace App\Http\Controllers\Api;

use App\Enums\CourtStatus;
use App\Enums\GamePlayerStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\CourtPlayerRequest;
use App\Http\Resources\CourtResource;
use App\Models\Court;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CourtPlayerController extends Controller
{

    public function store(CourtPlayerRequest $request, Court $court): JsonResponse
    {

        $court->players()->attach($request->array('players'));
        $court->load('players', 'game');

        $court->game->players()->updateExistingPivot(
            $court->players->pluck('id')->toArray(),
            ['status' => GamePlayerStatus::ASSIGNED]
        );

        $court->status =CourtStatus::Active;
        $court->save();

        return response()->json([
            'court' => CourtResource::make($court)
        ], Response::HTTP_OK);

    }

}
