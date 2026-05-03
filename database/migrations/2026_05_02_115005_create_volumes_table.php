<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('volumes', function (Blueprint $table) {
            $table->id();
            $table->string('titre');
            $table->integer('annee');
            $table->integer('numero');
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('volumes');
    }
};