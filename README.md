# Starlink Widget for iPhone & Android · v1.5

An unofficial, lightweight home screen widget for monitoring your Starlink terminal (developed and tested with Starlink Mini). It runs on iPhone and iPad using [Scriptable](https://scriptable.app/); Android compatibility has been reported by a user; the Android runtime and v1.5 setup remain experimental.

Created by **Benjamin Arnulf**, developed with ChatGPT.

## Download

**[Download Starlink Widget v1.5 (ZIP)](https://raw.githubusercontent.com/BenjaminArnulf/Starlink-Mini-Widget/main/Starlink-v1.5.zip)**

The ZIP contains the ready-to-import JavaScript and MIT license. No GitHub account, computer or command-line tools are needed.

> **Install entirely on your iPhone or iPad:** iOS has built-in ZIP support. Open the Files app, find the downloaded ZIP in Downloads, and tap it once. iOS automatically creates an unzipped folder next to the archive. Open that folder to find `Starlink.js`. No extra app is required to unzip. [Apple's official instructions](https://support.apple.com/en-us/102532).

## What's new in v1.5

- Original v1.4 design and Mini illustration retained.
- Green download and upload icons when online, gold power icon when telemetry is available.
- Automatic terminal model detection from reported hardware revision, with optional custom names.
- Improved status indicators: green online, amber degraded/reachable, red confirmed link failure, gray unreachable.
- Updated compatibility and installation guidance for iPhone, iPad and experimental Android.

## Widget preview

<img width="700" alt="Starlink v1.5 widget preview with sample download, upload, latency and power readings" src="Starlink-v1.5-preview.png" />

*Illustrative connected-state preview with sample telemetry (300 Mb/s download, 45 Mb/s upload, 24 ms latency, 31 W power). Not a speed-test result.*

## Features

- Connection status and last update
- Download and upload traffic (not a speed test)
- Latency in milliseconds
- Estimated terminal power consumption when telemetry is available
- Uptime on the medium widget
- Small and medium widget layouts
- Configurable refresh preference: 1, 5, 10 or 30 minutes
- Multi-dish support with individual names, network addresses, refresh intervals and last-seen timestamps
- No Starlink account login, API key, external server or iOS shortcut required

## Compatibility

- **iPhone / iPad (iOS / iPadOS):** Supported through Scriptable; follow the installation steps below.
- **Android:** Community-reported compatibility. An independent [Scriptable-compatible Android runtime](https://github.com/EdenleeGitHub/scriptable-android) may run the script on supported devices. Follow its installation instructions and import `Starlink.js`. The Android runtime and v1.5 have not been verified by the author; this is not the official iOS Scriptable app or a native Android APK. See [Installation.md](Installation.md).

## Installation (iPhone / iPad)

1. Install Scriptable from the App Store.
2. [Download the v1.5 ZIP file](https://raw.githubusercontent.com/BenjaminArnulf/Starlink-Mini-Widget/main/Starlink-v1.5.zip).
3. Open the Files app and find the ZIP in Downloads. **Tap to unzip**, then open the new folder.
4. **Import the JavaScript (.js) file** named `Starlink.js` into Scriptable (use the Files share sheet if Scriptable is offered), or copy its contents into a new script named `Starlink`.
5. Connect your iPhone to the Starlink network (or another local network that can reach the terminal at `192.168.100.1`).
6. Run the script in Scriptable. Allow local network access if iOS asks.
7. Add a Scriptable widget to your iPhone Home Screen. Choose the small or medium size, long-press it, select Edit Widget, and choose the Starlink script.

## Refresh interval

Open the script in Scriptable or tap the widget to choose **1, 5, 10 or 30 minutes**. The preference is saved locally and the default is **10 minutes**. To override the saved preference for a specific widget, long-press it, choose **Edit Widget**, and enter `1`, `5`, `10` or `30` in the Parameter field. Leave the parameter blank to use the saved preference.

These are requested refresh intervals, not guaranteed schedules. iOS may refresh less frequently, even with the 1-minute setting.

To preview labeled example telemetry without a terminal, set the widget parameter to `demo`.

## Multiple dishes

No parameter is required for a single dish. Leave Parameter blank to use the automatically detected model label (STARLINK if unknown), default address `192.168.100.1` and saved refresh preference (10 minutes if not changed). Existing simple number parameters and `demo` are still supported.

To monitor multiple terminals, add a separate Scriptable widget instance for each dish, select the same Starlink script, then enter optional semicolon-separated parameters in **Edit Widget → Parameter**:

| Parameter example | Widget title | Address | Refresh |
| --- | --- | --- | --- |
| *(blank)* | Auto-detected model | 192.168.100.1 | Saved default (10 min initially) |
| `5` | Auto-detected model | 192.168.100.1 | 5 min |
| `name=Home;ip=192.168.100.1;refresh=5` | STARLINK HOME | 192.168.100.1 | 5 min |
| `name=RV;ip=192.168.101.1;refresh=10` | STARLINK RV | 192.168.101.1 | 10 min |

All three keys are optional; their order does not matter. Use an independently reachable local IPv4 address (private, shared/CGNAT, or link-local range). Invalid or public IPs are rejected rather than contacted. Do not include a URL, port, or hostname.

**Network requirement:** Starlink terminals commonly use the same default management address. Adding a widget name does not identify a physical dish. To monitor multiple dishes simultaneously, their management endpoints must be independently reachable from the iPhone at distinct routed addresses (for example, using custom routing or address translation). The addresses above are examples, not instructions for changing a terminal's IP. Separate Wi-Fi networks using the same default IP cannot be distinguished reliably by the widget. Each configured name/address pair has a separate local last-seen timestamp.

## Residential dishes and bypass mode

The widget uses local gRPC-Web on port `9201`. Native gRPC on port `9200` is a different transport, not a model-specific setting. Other dish models are identified when compatible telemetry is available; residential models remain unverified. In bypass mode, the router may need a route to the dish management address. See [Installation.md](Installation.md) for details.

## Privacy and limitations

The script makes read-only telemetry calls to the configured local terminal address on port `9201` (default `192.168.100.1:9201`). It does not send telemetry to an external service or require credentials. It stores refresh preferences and the last successful update timestamp for each configured terminal locally on the device.

The widget requests its next refresh using the configured interval; iOS controls actual widget refresh timing. If your terminal is unreachable, the widget shows that status and the last-seen timestamp when available. A current reading requires network access to the terminal. Firmware changes may affect the unofficial telemetry interface or availability of individual metrics.

## License and attribution

Copyright © 2026–2027 Benjamin Arnulf. The source code is available under the [MIT License](LICENSE). The original dish illustration is original AI-generated artwork, not an official product image. Third-party trademarks and any third-party imagery in earlier releases are not covered by the license.

## Disclaimer

This is an independent, unofficial community project published by the author in a personal capacity. It is not affiliated with, endorsed by, or supported by Starlink, SpaceX, Scriptable, Apple, or the author's employer. All third-party names and trademarks belong to their respective owners.

Use this software at your own risk, and only with terminals you own or are authorized to monitor. The software is provided without warranty, as described in the MIT License. It is not intended for safety-critical monitoring.

Feedback and issue reports are welcome.
