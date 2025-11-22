<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ClubResource extends JsonResource
{


    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'uuid'        => $this->uuid,
            'name'        => $this->name,
            'location'    => $this->location,
            'description' => $this->description,
            'slug'        => $this->slug,
            'is_default'  => $this->whenPivotLoaded('club_user', function () {
                return (bool) $this->pivot->is_default;
            }),
        ];
    }
}
