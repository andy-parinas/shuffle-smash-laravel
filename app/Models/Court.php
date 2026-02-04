<?php

namespace App\Models;

use App\Enums\CourtStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Str;

class Court extends Model
{
    /** @use HasFactory<\Database\Factories\CourtFactory> */
    use HasFactory;

    /**
     * @var array<string, class-string|string>
     */
    protected $casts = [
        'status' => CourtStatus::class,
    ];

    public function getRouteKeyName(): string
    {
        return 'unique_key';
    }


    /**
     * @return BelongsTo<Game, $this>
     */
    public function game(): BelongsTo
    {
        return $this->belongsTo(Game::class);
    }

    /**
     * @return BelongsToMany<Player, $this>
     */
    public function players(): BelongsToMany
    {
        return $this->belongsToMany(Player::class);
    }


    protected $attributes = [
        'status' => CourtStatus::Open,
    ];

     protected static function booting()
    {
        static::creating(function ($model) {
            $model->unique_key ??= Str::random(64);
        });
    }

}
