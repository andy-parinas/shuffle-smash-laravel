<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LocationResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'        => $this->id,
            'name'      => $this->name,
            'street'    => $this->street,
            'suburb'    => $this->suburb,
            'state'     => $this->state,
            'postcode'  => $this->postcode,
            'country'   => $this->country
        ];
    }
}
