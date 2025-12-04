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
            'location'        => new LocationResource($this->whenLoaded('location')),
            'status'          => $this->status instanceof GameStatus
                ? $this->status->name
                : GameStatus::from((int) $this->status)->name,
            'schedule'        => $this->schedule,
            'allocated_slots' => $this->allocated_slots,
            'available_slots' => $this->available_slots,
            'num_of_courts' => $this->num_of_courts,
            'unique_key'      => $this->unique_key,
            'details' => $this->details,
            'players' => $this->whenLoaded('players')
        ];
    }
}
