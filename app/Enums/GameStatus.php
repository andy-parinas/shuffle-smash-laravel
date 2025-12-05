<?php

namespace App\Enums;

enum GameStatus: int
{
    case Scheduled = 0;
    case Ongoing = 1;
    case Finished = 2;
    case Canceled = 3;

    public function toLabel(): string
    {
        return match ($this) {
            self::Scheduled => 'Scheduled',
            self::Ongoing => 'Ongoing',
            self::Finished => 'Finished',
            self::Canceled => 'Canceled',
        };
    }
}
