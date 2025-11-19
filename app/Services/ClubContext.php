<?php

namespace App\Services;

use App\Models\Club;

class ClubContext
{
    private ?Club $club = null;

    public function setClub(Club $club): void
    {
        $this->club = $club;
    }

    public function getClub(): ?Club
    {
        return $this->club;
    }

    public function club(): ?Club
    {
        return $this->club;
    }

}
