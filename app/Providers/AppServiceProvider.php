<?php

namespace App\Providers;

use App\Models\Club;
use App\Services\ClubContext;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->singleton('ClubContext', function ($app) {
            $clubContext = new ClubContext();

            if ($app['auth']->check()) {

                /** @var Club $club */
                $club = $app['auth']->user()->getDefaultClub();

                $clubContext->setClub($club);
            }

            return $clubContext;
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        JsonResource::withoutWrapping();
    }
}
