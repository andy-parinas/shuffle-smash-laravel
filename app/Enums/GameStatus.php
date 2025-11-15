<?php

namespace App\Enums;

enum GameStatus: int
{
    case Scheduled = 0;
    case Ongoing = 1;
    case Finished = 2;
    case Canceled = 3;
}
