<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use App\Enums\GameStatus;

class GameResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'              => $this->id,
            'status'          => $this->status->toLabel(),
            'schedule'        => $this->schedule,
            'allocated_slots' => $this->allocated_slots,
            'available_slots' => $this->available_slots,
            'num_of_courts' => $this->num_of_courts,
            'unique_key'      => $this->unique_key,
            'details' => $this->details,
            'players' => PlayerResource::collection($this->whenLoaded('players')),
            'courts' => CourtResource::collection($this->whenLoaded('courts'))
        ];
    }
}
