<?php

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
        Schema::create('students', function (Blueprint $table) {
              $table->id();
              $table->string('nom');
              $table->string('prenom');
              $table->string('sexe');
              $table->string('image');
              $table->string('age');
              $table->timestamps();
              $table->date('date_de_naissance')->nullable()->change();
            $table->softDeletes();
            // nom correct de la table référencée
     
       $table->float('moyenne')->nullable()->change();    // cascade sur suppression

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('students', function (Blueprint $table) {
            $table->dropIfExists('students');
        });
    }
};
