<?php

use App\Models\Club;
use App\Models\Location;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('games', function (Blueprint $table) {
            $table->id();
            $table->dateTime('schedule');
            $table->integer('status');
            $table->unsignedInteger('allocated_slots');
            $table->unsignedInteger('available_slots');
            $table->unsignedInteger('num_of_courts');
            $table->string('unique_key')->unique();
            $table->text('details')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('games');
    }
};
