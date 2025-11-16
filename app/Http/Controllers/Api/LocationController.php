<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\LocationResource;
use App\Models\Location;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LocationController extends Controller
{
    public function index(Request $request, string $clubUuid): JsonResponse
    {
        $user = $request->user();
        if($user === null) abort(403);
        $club = $user->clubs()->where('uuid', $clubUuid)->firstOrFail();

        $locations = $club->locations;

        return response()->json([
            'results' => LocationResource::collection($locations)
        ], 200);
    }

    public function store(Request $request, string $clubUuid) : JsonResponse
    {
        $user = $this->getAuthenticatedUser($request);

        $club = $user->clubs()->where('uuid', $clubUuid)->firstOrFail();

        $location = $club->locations()->create($request->validate([
            'name' => 'required|string|max:255',
            'street' => 'required|string|max:255',
            'suburb' => 'required|string|max:255',
            'postcode' => 'nullable|int',
            'state' => 'nullable|string|max:255',
            'country' => 'nullable|string|max:255',
        ]));


        return response()->json([
            'location' => new LocationResource($location)
        ], 201);
    }
}
