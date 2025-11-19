<?php

namespace App\Http\Middleware;

use App\Models\Club;
use App\Services\ClubContext;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ResolveClubContext
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user) {

            /** @var Club $club */
            $club = $user->getDefaultClub();

            if (app()->has(ClubContext::class) ){
                app(ClubContext::class)->setClub($club);

            }

            dump(app(ClubContext::class)->getClub());
        }

        return $next($request);
    }
}
