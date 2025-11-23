<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SessionController extends Controller
{
    public function clubStore(Request $request)
    {
        $validated = $request->validate([
            'club_id' => ['nullable', 'exists:clubs,id'],
        ]);

        // Save to session (or clear it if null)
        session(['selected_club_id' => $validated['club_id'] ?? null]);

        // For Inertia, usually just go back / stay on page
        return back();
    }
}
