<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreMediaRequest;
use App\Http\Requests\UpdateMediaRequest;
use App\Http\Resources\MediaResource;
use App\Models\Media;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;

class MediaController extends Controller
{
    /**
     * Display a listing of the media, optionally filtered by title, type, or genre.
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $media = Media::query()
            ->withCount('users')
            ->when(
                $request->filled('search'),
                fn ($query) => $query->where('title', 'like', '%'.$request->string('search').'%')
            )
            ->when(
                $request->filled('type'),
                fn ($query) => $query->where('type', $request->string('type'))
            )
            ->when(
                $request->filled('genre'),
                fn ($query) => $query->where('genre', $request->string('genre'))
            )
            ->latest('id')
            ->paginate($request->integer('per_page', 10))
            ->withQueryString();

        return MediaResource::collection($media);
    }

    /**
     * List the distinct genres available in the catalog.
     */
    public function genres(): JsonResponse
    {
        $genres = Media::query()
            ->select('genre')
            ->whereNotNull('genre')
            ->distinct()
            ->orderBy('genre')
            ->pluck('genre');

        return response()->json(['data' => $genres]);
    }

    /**
     * Store a newly created media in storage.
     */
    public function store(StoreMediaRequest $request): MediaResource
    {
        $data = $request->validated();
        $data['thumbnail'] = $this->storeThumbnail($request);

        $media = Media::create($data);

        return new MediaResource($media);
    }

    /**
     * Store the uploaded thumbnail on the public disk, if present.
     */
    private function storeThumbnail(Request $request): ?string
    {
        if (! $request->hasFile('thumbnail')) {
            return null;
        }

        return $request->file('thumbnail')->store('media', 'public');
    }

    /**
     * Display the specified media with the users that own it.
     */
    public function show(Media $media): MediaResource
    {
        return new MediaResource($media->load('users'));
    }

    /**
     * Update the specified media in storage.
     */
    public function update(UpdateMediaRequest $request, Media $media): MediaResource
    {
        $data = $request->validated();

        if ($request->hasFile('thumbnail')) {
            if ($media->thumbnail) {
                Storage::disk('public')->delete($media->thumbnail);
            }

            $data['thumbnail'] = $this->storeThumbnail($request);
        }

        $media->update($data);

        return new MediaResource($media);
    }

    /**
     * Remove the specified media from storage.
     */
    public function destroy(Media $media): Response
    {
        if ($media->thumbnail) {
            Storage::disk('public')->delete($media->thumbnail);
        }

        $media->delete();

        return response()->noContent();
    }
}
