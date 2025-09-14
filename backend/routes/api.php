<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ItemController;

Route::prefix('v1')->group(function () {
    // Public auth routes
    Route::post('/auth/login', [AuthController::class, 'login']);

    // Protected routes (need Bearer token)
    Route::middleware('auth:api')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        // Inventory
        Route::get('/items', [ItemController::class, 'index']);
        Route::post('/items', [ItemController::class, 'store']);
        Route::patch('/items/{id}/quantity', [ItemController::class, 'updateQuantity']);
        Route::delete('/items/{id}', [ItemController::class, 'destroy']);
    });
});
