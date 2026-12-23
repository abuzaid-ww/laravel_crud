@extends ('layouts.app')

@push('styles')
    @vite('resources/css/api-explorer.css')
@endpush

@section('content')
    <main class=" py-4">
        <div class="container py-4">
            <!-- Authentication login example -->
            <h3>Login Example</h3>

            <input type="text" id="authUsername" class="form-control mb-2" placeholder="Username">

            <input type="password" id="authPassword" class="form-control mb-2" placeholder="Password">

            <button id="authLoginBtn" class="btn btn-primary">
                Login
            </button>

            <p id="authMessage" class="mt-3"></p>

            <hr>
            <hr>
            <!-- Protected API example -->
            <div class="container mt-4">
                <button id="authProfileBtn" class="btn btn-success">
                    Get Profile
                </button>

                <pre id="authProfileResult" class="mt-3"></pre>
            </div>
        </div>
        <div class="container py-4">
            <h2 class="mb-3">API Request Practice</h2>

            <div class="d-flex flex-wrap gap-2 mb-3">
                <button id="httpLabGetBtn" class="btn btn-primary">GET</button>
                <button id="httpLabPostBtn" class="btn btn-success">POST</button>
                <button id="httpLabPutBtn" class="btn btn-warning">PUT</button>
                <button id="httpLabPatchBtn" class="btn btn-info">PATCH</button>
                <button id="httpLabDeleteBtn" class="btn btn-danger">DELETE</button>
            </div>

            <h5>API Response</h5>
            <pre id="httpLabOutput" class="bg-light border rounded p-3 text-wrap"></pre>
        </div>
        <div class="container">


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
        </div>
    </main>
@endsection

@push('scripts')
    @vite('resources/js/api-explorer.js')
@endpush
