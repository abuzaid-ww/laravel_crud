@extends ('layouts.app')

@push('styles')
    @vite('resources/css/api-explorer.css')
@endpush

@section('content')
    <main class="container py-4">

        <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
            <div>
                <h2>API Explorer</h2>
                <p class="text-muted mb-0">Explore posts and manage your favourites.</p>
            </div>

            <button id="apiExplorerLoadBtn" class="btn btn-primary">
                Reload Posts
            </button>
        </div>

        <div class="row g-3 mb-4">
            <div class="col-md-8">
                <input type="text" id="apiExplorerSearch" class="form-control" placeholder="Search posts...">
            </div>

            <div class="col-md-4">
                <select id="apiExplorerFilter" class="form-select">
                    <option value="all">All Posts</option>
                    <option value="saved">Favourite Posts</option>
                </select>
            </div>
        </div>

        <div id="apiExplorerMessage" class="mb-3"></div>

        <div id="apiExplorerPosts" class="row g-3">
            <!-- Posts will appear here -->
        </div>

    </main>
@endsection

@push('scripts')
    @vite('resources/js/api-explorer.js')
@endpush
