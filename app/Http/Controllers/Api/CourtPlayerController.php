<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\CourtPlayerRequest;
use App\Http\Resources\CourtResource;
use App\Models\Court;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CourtPlayerController extends Controller
{

    public function store(CourtPlayerRequest $request, string $uniqueKey)
    {
        $court = Court::where('unique_key', '=', $uniqueKey)
            ->with('players')
            ->firstOrFail();

        $court->players()->attach($request->array('players'));

        return response()->json([
            'court' => CourtResource::make($court)
        ], Response::HTTP_OK);

    }

}
