@extends('layouts.app')
@section('content')
    <section class="py-5">
        <div class="container py-5">
            <div class="row justify-content-center align-items-center min-vh-75 text-center py-5">
                <div class="col-md-8">
                    <h1 class="display-1 fw-bold text-primary">404</h1>
                    <h2 class="h4 mb-3">Oops! Page not found.</h2>
                    <p class="text-muted mb-4">The page you are looking for might have been removed, had its name changed, or
                        is temporarily unavailable.</p>
                    <a href="{{ url('/') }}" class="btn btn-primary px-4 py-2">Back to Home</a>
                </div>
            </div>
        </div>
    </section>
@endsection
