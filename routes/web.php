<?php

use App\Http\Controllers\PostController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::get('/', function () {
    return view('accounts.index');
});
Route::get('/dashboard', fn() => view('accounts.index'))->name('dashboard');
Route::get('/transactions', fn() => view('accounts.index'))->name('transactions');
Route::get('/accounts', fn() => view('accounts.index'))->name('accounts');
Route::get('/investments', fn() => view('accounts.index'))->name('investments');
Route::get('/credit-cards', fn() => view('accounts.index'))->name('credit-cards');
Route::get('/loans', fn() => view('accounts.index'))->name('loans');
Route::get('/services', fn() => view('accounts.index'))->name('services');
Route::get('/my-privileges', fn() => view('accounts.index'))->name('my-privileges');
Route::get('/settings', fn() => view('accounts.index'))->name('settings');

// Route::get('/', function () {
//     return view('welcome');
// });

// Route::get('/', function () {
//     // $post = Post::all(); // for all post
//     // $post = Post::where('user_id', auth()->id())->get(); //for the current user's post only
//     $post = [];
//     if(auth()->check()){
//         $post = auth()->user()->userCoolPosts()->latest()->get();
//     }
//     return view('home', ['posts' => $post]);
// });

Route::post('/register', [UserController::class, 'register']);
Route::post('/logout', [UserController::class, 'logout']);
Route::post('/login', [UserController::class, 'login']);

// blog post related class
Route::post('/create-post', [PostController::class, 'createPost']);
Route::get('/edit-post/{post}',  [PostController::class, 'showEditScreen']);
Route::put('/edit-post/{post}',  [PostController::class, 'actuallyUpdatePost']);
Route::delete('/delete-post/{post}',  [PostController::class, 'deletePost']);
Route::get('all-posts', [PostController::class, 'allPost'])->name('all-post');
// Route::get('/post/{post}', [PostController::class, 'show'])->name('post.show');
Route::get('/post/{post:slug}', [PostController::class, 'show'])->name('post.show');

// products related
Route::get('/products', [ProductController::class, 'index'])->name('products.index');

Route::get('/practice', function () {
    return view('practice');
})->name('practice');

Route::get('/api-explorer', function () {
    return view('api-explorer');
})->name('api-explorer');
