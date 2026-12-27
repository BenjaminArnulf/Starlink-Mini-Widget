# Starlink Mini Widget for iOS · v1.3

An unofficial, lightweight iPhone home screen widget for monitoring your Starlink Mini using [Scriptable](https://scriptable.app/).

Created by **Benjamin Arnulf**, developed with ChatGPT.

## Screenshot

![Starlink Mini widget on the iOS Home Screen](screenshot.webp)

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

## Installation

1. Install Scriptable from the App Store.
2. Download [Starlink-Mini.js](Starlink-Mini.js) (open the file and select **Raw** or the download button), or use **Code → Download ZIP** on this repository.
3. In Scriptable, create a new script, paste the JavaScript source, and name it `Starlink Mini`. Alternatively, import the downloaded JS into Scriptable.
4. Connect your iPhone to the Starlink Mini network (or another local network that can reach the terminal at `192.168.100.1`).
5. Run the script in Scriptable. Allow local network access if iOS asks.
6. Add a Scriptable widget to your iPhone Home Screen. Choose the small or medium size, long-press it, select Edit Widget, and choose the Starlink Mini script.

## Refresh interval

Open the script in Scriptable or tap the widget to choose **1, 5, 10 or 30 minutes**. The preference is saved locally and the default is **10 minutes**. To override the saved preference for a specific widget, long-press it, choose **Edit Widget**, and enter `1`, `5`, `10` or `30` in the Parameter field. Leave the parameter blank to use the saved preference.

These are requested refresh intervals, not guaranteed schedules. iOS may refresh less frequently, even with the 1-minute setting.

To preview labeled example telemetry without a terminal, set the widget parameter to `demo`.

## Multiple dishes (new in v1.3)

No parameter is required for a single dish. Leave Parameter blank to retain the original **STARLINK MINI** label, default address `192.168.100.1` and saved refresh preference (10 minutes if not changed). Existing simple number parameters and `demo` are still supported.

To monitor multiple terminals, add a separate Scriptable widget instance for each dish, select the same Starlink Mini script, then enter optional semicolon-separated parameters in **Edit Widget → Parameter**:

| Parameter example | Widget title | Address | Refresh |
| --- | --- | --- | --- |
| *(blank)* | STARLINK MINI | 192.168.100.1 | Saved default (10 min initially) |
| `5` | STARLINK MINI | 192.168.100.1 | 5 min |
| `name=Home;ip=192.168.100.1;refresh=5` | STARLINK HOME | 192.168.100.1 | 5 min |
| `name=RV;ip=192.168.101.1;refresh=10` | STARLINK RV | 192.168.101.1 | 10 min |

All three keys are optional; their order does not matter. Use an independently reachable local IPv4 address (private, shared/CGNAT, or link-local range). Invalid or public IPs are rejected rather than contacted. Do not include a URL, port, or hostname.

**Network requirement:** Starlink terminals commonly use the same default management address. Adding a widget name does not identify a physical dish. To monitor multiple dishes simultaneously, their management endpoints must be independently reachable from the iPhone at distinct routed addresses (for example, using custom routing or address translation). The addresses above are examples, not instructions for changing a terminal's IP. Separate Wi-Fi networks using the same default IP cannot be distinguished reliably by the widget. Each configured name/address pair has a separate local last-seen timestamp.

## Privacy and limitations

The script makes read-only telemetry calls to the configured local terminal address on port `9201` (default `192.168.100.1:9201`). It does not send telemetry to an external service or require credentials. It stores refresh preferences and the last successful update timestamp for each configured terminal locally on the device.

The widget requests its next refresh using the configured interval; iOS controls actual widget refresh timing. If your terminal is unreachable, the widget shows that status and the last-seen timestamp when available. A current reading requires network access to the terminal. Firmware changes may affect the unofficial telemetry interface or availability of individual metrics.

## License and attribution

Copyright © 2026 Benjamin Arnulf. The source code is available under the [MIT License](LICENSE). The license does not grant rights to embedded third-party product imagery or Starlink/SpaceX trademarks.

This is an independent, unofficial community project. It is not affiliated with, endorsed by, or supported by Starlink or SpaceX.

Feedback and issue reports are welcome.
