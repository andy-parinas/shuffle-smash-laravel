<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\LocationResource;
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

    public function store(Request $request)
    {
        dd($request->all());
        return redirect()->back()->with('success', 'Location created!');
    }
}
