<?php

namespace App\Models;

use App\Enums\GameStatus;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class Game extends Model
{
    /** @use HasFactory<\Database\Factories\GameFactory> */
    use HasFactory;

    protected $fillable = [
        'schedule',
        'allocated_slots',
        'available_slots',
        'status',
        'unique_key',
        'num_of_courts',
        'details'
    ];

    /**
     * @var array<string, class-string|string>
     */
    protected $casts = [
        'status' => GameStatus::class,
    ];

    /**
     * @return BelongsToMany<Player, $this>
     */
    public function players(): BelongsToMany
    {
        return $this->belongsToMany(Player::class)
            ->withPivot('status');
    }

    /**
     * @return BelongsTo<Club, $this>
     */
    public function club(): BelongsTo
    {
        return $this->belongsTo(Club::class);
    }

    /**
     * @return BelongsTo<Location, $this>
     */
    public function location(): BelongsTo
    {
        return $this->belongsTo(Location::class);
    }

    /**
     * @return HasMany<Court, $this>
     */
    public function courts() : HasMany
    {
        return $this->hasMany(Court::class);
    }

    /**
     * Format the schedule as Australian date with AM/PM time.
     */
    protected function schedule(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => $value === null
                ? null
                : Carbon::parse($value)
                    ->setTimezone('Australia/Brisbane')
                    ->format('d/m/Y h:i A'),
        );
    }

    protected $attributes = [
        'status' => GameStatus::Scheduled,
    ];

    protected static function booting()
    {
        static::creating(function ($model) {
            $model->unique_key ??= Str::random(16);
        });
    }

}
