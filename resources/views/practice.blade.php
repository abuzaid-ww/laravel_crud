@extends('layouts.app')

@section('content')
    <section class="py-5 bg-light">
        <div class="container">

            <!-- DOM Manipulation -->
            <div class="card shadow-sm p-4 mb-4">
                <h4 class="mb-3">1. DOM Manipulation</h4>
                <h2 id="title">Hello World</h2>
                <hr>
                <h2 id="heading">Hello</h2>
            </div>

            <!-- Selectors -->
            <div class="card shadow-sm p-4 mb-4">
                <h4 class="mb-3">2. Selectors</h4>
                <p class="message">First paragraph</p>
                <p class="message">Second paragraph</p>
            </div>

            <!-- Create and Remove Elements -->
            <div class="card shadow-sm p-4 mb-4">
                <h4 class="mb-3">3. Create and Remove Elements</h4>
                <ul id="userList" class="list-group mb-3"></ul>
            </div>

            <!-- Event Handling -->
            <div class="card shadow-sm p-4 mb-4">
                <h4 class="mb-3">4. Event Handling</h4>

                <div class="mb-3">
                    <input type="text" id="username" class="form-control" placeholder="Enter name">
                </div>

                <button id="submitBtn" class="btn btn-primary">Submit</button>

                <p id="result" class="mt-3 mb-0"></p>
            </div>

            <!-- Forms and Validation -->
            <div class="card shadow-sm p-4 mb-4">
                <h4 class="mb-3">5. Forms and Validation</h4>

                <form id="userForm">
                    <div class="mb-3">
                        <input type="text" id="userName" class="form-control" placeholder="Enter name">
                        <p id="nameError" class="text-danger small mt-2 mb-0"></p>
                    </div>

                    <button type="submit" class="btn btn-success">Submit</button>
                </form>
            </div>

            <!-- Event Delegation -->
            <div class="card shadow-sm p-4 mb-4">
                <h4 class="mb-3">6. Event Delegation</h4>

                <ul id="employeeList" class="list-group">
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        Abu
                        <button class="removeEmployee btn btn-danger btn-sm">Delete</button>
                    </li>

                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        Rahul
                        <button class="removeEmployee btn btn-danger btn-sm">Delete</button>
                    </li>

                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        John
                        <button class="removeEmployee btn btn-danger btn-sm">Delete</button>
                    </li>
                </ul>
            </div>

            <!-- Event Bubbling -->
            <div class="card shadow-sm p-4 mb-4">
                <h4 class="mb-3">7. Event Bubbling</h4>

                <div id="bubbleParent" class="p-4 bg-info-subtle rounded">
                    Parent
                    <button id="bubbleChild" class="btn btn-primary ms-2">
                        Click Me
                    </button>
                </div>
            </div>

            <!-- Event Capturing -->
            <div class="card shadow-sm p-4 mb-4">
                <h4 class="mb-3">8. Event Capturing</h4>

                <div id="captureParent" class="p-4 bg-warning-subtle rounded">
                    Parent
                    <button id="captureChild" class="btn btn-primary ms-2">
                        Click Me
                    </button>
                </div>
            </div>

            <!-- Event Bubbling -->
            <div class="card shadow-sm p-4 mb-4">
                <h4 class="mb-3">9. Debouncing</h4>

                <div id="bubbleParent" class="p-4 bg-success-subtle rounded">
                    <input type="text" id="searchInput" class="form-control" placeholder="Search employees">
                </div>
            </div>
        </div>
    </section>
@endsection

@push('scripts')
    @vite('resources/js/practice.js')
@endpush
