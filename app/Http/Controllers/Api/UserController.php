<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class UserController extends Controller
{
    /**
     * Display a listing of the users.
     */
    public function index(): AnonymousResourceCollection
    {
        return UserResource::collection(
            User::query()->withCount('media')->paginate(10)
        );
    }

    /**
     * Display the specified user with their media collection.
     */
    public function show(User $user): UserResource
    {
        return new UserResource($user->load('media'));
    }
}
