<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TransactionController;

Route::middleware('auth')->group(function () {
    Route::redirect('transaction', '/transaction');
    Route::get('transaction', [TransactionController::class, 'transaction'])->name('transaction');
});
