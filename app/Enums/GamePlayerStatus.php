<?php

namespace App\Enums;

enum GamePlayerStatus: int
{
    case UNASSIGNED = 0;

    case ASSIGNED = 1;


    public function toLabel(): string
    {
        return match ($this) {
            self::UNASSIGNED => 'Unassigned',
            self::ASSIGNED => 'Assigned',
        };
    }
}
