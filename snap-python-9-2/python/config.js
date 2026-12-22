// Snap! + Python - configuration
//
// In this deployed copy the Pyodide Python runtime (314.0.8) and the Monaco
// editor (0.58.0) are served from python/vendor/, not from a CDN. To self-host - e.g. for offline
// use, a locked-down school network, or the test suite - define
// window.SnapPythonConfig *before* this script runs:
//
//     <script>
//         window.SnapPythonConfig = {
//             pyodideURL: '/vendor/pyodide/',
//             monacoURL: '/vendor/monaco-editor/min/vs'
//         };
//     </script>
//
// See docs/python/plans/00-overview-and-decisions.md (D5).

(function () {
    'use strict';

    var defaults = {
        // directory containing pyodide.mjs, with a trailing slash
        pyodideURL: 'python/vendor/pyodide/',
        // Monaco's "vs" directory (AMD build), without a trailing slash
        monacoURL: 'python/vendor/monaco-editor/min/vs',
        // 'split' | 'python' | 'blocks'; overridden by ?view= and by the
        // user's last choice
        view: 'split',
        // delay before a text edit is translated to blocks (ms)
        syncDelay: 600,
        // persist layout / view choices in localStorage
        remember: true
    };

    window.SnapPythonConfig = Object.assign(
        defaults,
        window.SnapPythonConfig || {}
    );
}());
