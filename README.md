# Starlink Mini Widget for iOS · v1.2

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
- No Starlink account login, API key, external server or iOS shortcut required

## Installation

1. Install Scriptable from the App Store.
2. Download [Starlink-Mini.js](Starlink-Mini.js) (open the file and select **Raw** or the download button), or use **Code → Download ZIP** on this repository.
3. In Scriptable, create a new script, paste the JavaScript source, and name it `Starlink Mini`. Alternatively, import the downloaded JS into Scriptable.
4. Connect your iPhone to the Starlink Mini network (or another local network that can reach the terminal at `192.168.100.1`).
5. Run the script in Scriptable. Allow local network access if iOS asks.
6. Add a Scriptable widget to your iPhone Home Screen. Choose the small or medium size, long-press it, select Edit Widget, and choose the Starlink Mini script.

## Refresh interval (new in v1.2)

Open the script in Scriptable or tap the widget to choose **1, 5, 10 or 30 minutes**. The preference is saved locally and the default is **10 minutes**. To override the saved preference for a specific widget, long-press it, choose **Edit Widget**, and enter `1`, `5`, `10` or `30` in the Parameter field. Leave the parameter blank to use the saved preference.

These are requested refresh intervals, not guaranteed schedules. iOS may refresh less frequently, even with the 1-minute setting.

To preview labeled example telemetry without a terminal, set the widget parameter to `demo`.

## Privacy and limitations

The script makes read-only telemetry calls to the terminal's local interface at `192.168.100.1:9201`. It does not send telemetry to an external service or require credentials. It stores the last successful update timestamp locally on the device.

The widget requests its next refresh using the configured interval; iOS controls actual widget refresh timing. If your terminal is unreachable, the widget shows that status and the last-seen timestamp when available. A current reading requires network access to the terminal. Firmware changes may affect the unofficial telemetry interface or availability of individual metrics.

## License and attribution

Copyright © 2026 Benjamin Arnulf. The source code is available under the [MIT License](LICENSE). The license does not grant rights to embedded third-party product imagery or Starlink/SpaceX trademarks.

This is an independent, unofficial community project. It is not affiliated with, endorsed by, or supported by Starlink or SpaceX.

Feedback and issue reports are welcome.
