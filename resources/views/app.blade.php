<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title inertia>{{ config('app.name', 'Laravel') }}</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <!-- Critical CSS for instant loader rendering -->
        <style>
            #loading {
                position: fixed; inset: 0; z-index: 50;
                display: flex; align-items: center; justify-content: center;
                background-color: #0f172a; /* Tailwind bg-slate-900 */
                font-family: 'figtree', ui-sans-serif, system-ui, sans-serif;
            }
            .loader-content { text-align: center; }
            .spinner {
                display: inline-block;
                width: 3rem; height: 3rem;
                border-radius: 50%;
                border: 4px solid #94a3b8; /* Tailwind border-slate-400 */
                border-top-color: #f1f5f9; /* Tailwind border-slate-100 */
                animation: spin 1s linear infinite;
                margin-bottom: 1rem;
            }
            .loader-title {
                font-size: 1.5rem; font-weight: 700;
                color: #ffffff; margin-bottom: 0.5rem; margin-top: 0;
            }
            .loader-text {
                color: #cbd5e1; /* Tailwind text-slate-300 */ margin: 0;
            }
            @keyframes spin { to { transform: rotate(360deg); } }
        </style>

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        
        <div id="loading">
            <div class="loader-content">
                <div class="spinner"></div>
                <h1 class="loader-title">Journal Scientifique</h1>
                <p class="loader-text">Chargement en cours...</p>
            </div>
        </div>

        @inertia
        
        <script>
            document.addEventListener('DOMContentLoaded', function() {
                setTimeout(() => {
                    const loading = document.getElementById('loading');
                    if (loading) {
                        loading.style.display = 'none';
                    }
                }, 1000); // Show for at least 1 second
            });
        </script>
    </body>
</html>