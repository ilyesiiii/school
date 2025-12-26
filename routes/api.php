<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\ClasseController;
use App\Http\Controllers\ProfesseurController;
Route::resource('/students',StudentController::class);
Route::resource('/classes',ClasseController::class);
Route::resource('/professeurs',ProfesseurController::class);
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
