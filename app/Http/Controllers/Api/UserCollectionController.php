<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreUserCollectionRequest;
use App\Http\Resources\MediaResource;
use App\Models\Media;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Symfony\Component\HttpFoundation\Response;

class UserCollectionController extends Controller
{
    /**
     * Display the media collection owned by the given user.
     */
    public function index(User $user): AnonymousResourceCollection
    {
        return MediaResource::collection(
            $user->media()->latest('media_user.created_at')->paginate(10)
        );
    }

    /**
     * Add a media to the user's collection.
     */
    public function store(StoreUserCollectionRequest $request, User $user): JsonResponse
    {
        $media = Media::findOrFail($request->validated('media_id'));

        if ($user->media()->whereKey($media->id)->exists()) {
            return response()->json([
                'message' => 'Media sudah ada di koleksi pengguna.',
            ], Response::HTTP_CONFLICT);
        }

        $user->media()->attach($media->id);

        return (new MediaResource($media->load('users')))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    /**
     * Remove a media from the user's collection.
     */
    public function destroy(User $user, Media $media): JsonResponse
    {
        $detached = $user->media()->detach($media->id);

        if ($detached === 0) {
            return response()->json([
                'message' => 'Media tidak ditemukan di koleksi pengguna.',
            ], Response::HTTP_NOT_FOUND);
        }

        return response()->json([
            'message' => 'Media berhasil dihapus dari koleksi pengguna.',
        ]);
    }
}
