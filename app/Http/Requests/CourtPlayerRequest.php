<?php

namespace App\Http\Requests;

use App\Models\Court;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CourtPlayerRequest extends FormRequest
{

    protected ?Court $court = null;

    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }


    protected function prepareForValidation(): void
    {
        // If your URL param is the court unique key
        $this->court = Court::where('unique_key', $this->route('uniqueKey'))->first();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $gameId = optional($this->court?->game)->id;

        return [
            'players' => ['required', 'array'],
            'players.*' => [
                'integer',
                Rule::exists('game_player', 'player_id')
                    ->where('game_id', $gameId)
            ],
        ];
    }
}
