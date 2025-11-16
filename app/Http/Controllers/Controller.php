<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Http\Request;

abstract class Controller
{
    protected function getAuthenticatedUser(Request $request): User
    {
        $user = $request->user();
        if ($user === null){
            throw new AuthenticationException();
        }

        return $user;
    }
}
