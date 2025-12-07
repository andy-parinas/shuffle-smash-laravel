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
            'allocated_slots' => 'required|int|min:4|max:100',
            'num_of_courts' => 'required|int|min:1|max:20',
            'details' => 'nullable|string'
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
            'allocated_slots.required' => 'Please enter the number of available slots.',
            'allocated_slots.int' => 'Slots must be a whole number.',
            'allocated_slots.min' => 'There must be at least 4 slots per game.',
            'allocated_slots.max' => 'Slots cannot exceed 100 for a single game.',
            'num_of_courts.required' => 'Please enter the number of courts.',
            'num_of_courts.int' => 'Courts must be a whole number.',
            'num_of_courts.min' => 'There must be at least 1 court.',
            'num_of_courts.max' => 'Courts cannot exceed 20 for a single game.'
        ];
    }
}
