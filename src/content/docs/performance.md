# Performance and measurements

## Measurement policy

Do not infer low resource use from Rust or from use of the operating system's
WebView. Measure the Rust process separately from the complete application
process tree, including WebView subprocesses where the OS exposes them.
Record OS, hardware, runtime/WebView versions, build profile, application
content, and measurement method.

## Current Windows sample

One Windows 11 packaged smoke run recorded:

- Runtime logging initialization: about 1.6 ms.
- Native event-loop initialization: about 10 ms.
- Native window creation: about 29 ms.
- WebView initialization: about 4.34 s.
- Portable archive size for a tiny static fixture: about 21.5 MB.

These are single-run observations, not a benchmark, before/after comparison, or
performance guarantee. WebView initialization dominates the reported startup
phases in that run. No representative memory, idle CPU, IPC latency, power, or
long-session measurement has been collected yet.

## Repeatable measurements

Use `scripts/measure-runtime.ps1` on Windows with a packaged runtime and record
the generated sample CSV together with the machine/runtime conditions. The
script samples the runtime and descendant process memory/CPU; WebView process
parentage may vary by WebView2 version, so inspect its process list before
interpreting totals.

Measure startup separately using the runtime's structured startup logs. For
IPC, benchmark repeated representative calls in an actual WebView and report
the distribution (median and tail percentiles), not only the fastest call.
Measure archive size with a release package and keep frontend/backend content
constant when comparing changes.

## Resource lifecycle

Managed windows use independent WebViews. Their native content is owned by the
window/event-loop lifecycle, and closing a window drops that content. Backend
children are terminated and waited for when the application exits. The runtime
does not yet reuse WebViews, suspend inactive WebViews, restart crashed
backends, or recover from WebView process crashes. Do not promise those
behaviors to application developers.

## Optimization priorities

1. Repeatedly measure WebView startup and complete process-tree memory.
2. Measure idle CPU and wakeups in a long-lived packaged app.
3. Profile representative IPC sequences before changing serialization or
   allocation behavior.
4. Compare frontend and backend distribution sizes independently.
5. Re-run the same native measurements after each optimization.

The 10 MB Rust-process memory target is a stretch goal only. The system WebView
and application assets are outside that target.
