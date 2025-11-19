<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CreateGameRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'schedule' => 'required|date|after:now',
            'clubUuid' => 'required|exists:clubs,uuid',
            'location' => 'required|exists:locations,id',
            'slots' => 'required|int|min:4|max:500'
        ];
    }

    /**
     * Custom validation messages.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'schedule.required' => 'Please pick a date and time for the game.',
            'schedule.date' => 'The schedule must be a valid date and time.',
            'schedule.after' => 'The schedule must be later than the current date and time.',
            'clubUuid.required' => 'Please choose a club for this game.',
            'clubUuid.exists' => 'The selected club could not be found.',
            'location.required' => 'Please select where the game will be played.',
            'location.exists' => 'The selected location is not available.',
            'slots.required' => 'Please enter the number of available slots.',
            'slots.int' => 'Slots must be a whole number.',
            'slots.min' => 'There must be at least 4 slots per game.',
            'slots.max' => 'Slots cannot exceed 500 for a single game.'
        ];
    }
}
