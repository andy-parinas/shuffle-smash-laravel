<?php

namespace App\Enums;

enum CourtStatus: string
{
    case Active = 'active';
    case Open = 'open';
    case Closed = 'closed';
}
