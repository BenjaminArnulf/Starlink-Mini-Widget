# Starlink Widget v1.5
Benjamin Arnulf · Developed with ChatGPT

The original v1.4 layout, the four KPIs, embedded Mini illustration, colors,
settings and local read-only connection are preserved.

## Changes
- Original uncluttered KPI layout, without trend lines. Download and upload
  icons are green when the dish is online and the corresponding reading is
  available (even at 0 Mb/s). The power icon is gold when power is available.
  Unavailable metrics use muted gray icons; latency remains neutral gray.
- Automatic hardware identification from the terminal's reported revision:
  Mini and known Standard revisions, plus known High Performance identifiers.
  Unknown models retain STARLINK and the detected revision is available in
  the in-app diagnostic output. A custom name takes precedence.
- Green Online, amber Reachable/Degraded/temporary states, red confirmed
  link failures, gray Not reachable (which may simply mean you are away).
  The original timestamps and refresh settings remain intact.
- Explicit demo mode, with representative simulated connected readings and
  no trend lines. No real telemetry is fabricated.

## iPhone / iPad: installation
1. Unzip this file in Files.
2. Open Scriptable. Create a new script named **Starlink** and
   paste the entire Starlink.js file into it (or import the JS file via Files
   and rename it). Do not overwrite your 1.4 script yet.
3. Connect to Starlink Wi-Fi or a LAN with access to your own terminal.
4. Run the script. If prompted, allow local network access. Select the
   refresh interval; the preview appears. The choices are 1, 5, 10, 30 min.
5. Add a medium Scriptable widget and select the test script. A separate
   widget can be configured with Parameter **demo** for the preview.
   Clear demo mode before viewing actual data. Existing named-dish
   parameters are supported, for example name=RV;ip=192.168.101.1;refresh=5.
6. To revert, select your old script in Edit Widget.
   Both versions deliberately continue to use the same refresh preference
   and last-seen cache. OS scheduling determines actual refresh timing.

## Residential / bypass mode
The default dish address is 192.168.100.1. The widget uses gRPC-Web on
port 9201, not native HTTP/2 gRPC on 9200. These ports are different transports,
not Mini versus Residential model identifiers. A simple port substitution
would not implement native gRPC. Residential support is intended where
the firmware exposes compatible read-only telemetry on 9201; it is not
yet verified on a residential terminal. If the dish responds on a different
reachable private IPv4 address, set ip=ADDRESS in the widget parameter
(no port). Bypass mode may require a route to the dish through your router.
Never expose its management endpoint to the public internet.

## Android (Google Pixel, Samsung, etc.) — experimental
Official Scriptable is iOS/iPadOS only. A user reported Android success
with an earlier version, but the exact runtime was not identified.
An independent, open-source Android Scriptable-compatible implementation
is available at https://github.com/EdenleeGitHub/scriptable-android .
It documents file import, binary HTTP, SF symbol substitutes,
and launcher widgets. It is NOT the official Apple Scriptable app and
this build has not been tested in that runtime.

If you already use a trusted compatible runtime, import/paste Starlink.js,
run it connected to your dish network, and add its medium launcher widget.
Test first with the demo parameter, then remove demo and compare real
readings against the official Starlink app. If exploring the independent
runtime above, review its source and installation instructions carefully;
only install software you trust. The developer documents Android 8+ and
an APK release. Send the exact app/version and any errors with feedback.
Do not assume Android support is guaranteed or that Scriptable exists
as an official Google Play app. A dedicated native APK is not included.

## Validation and limitations
JavaScript syntax and simulated status/KPI color/layout tests passed.
Residential telemetry and Android have not been tested
with this release. The author verified the Mini widget on iPhone. Residential and Android remain unverified.
The script uses only local read-only status/history calls; no credentials,
cloud service, or account login. It isn't intended for safety-critical
monitoring. Network conditions and firmware may affect metrics.

Sources for protocol and Android compatibility:
- https://github.com/SpaceExplorationTechnologies/enterprise-api/tree/master/device-api
- https://docs.rs/starlink-grpc-client/latest/src/starlink_grpc_client/proto_bindings/space_x.api.device.rs.html
- https://github.com/sparky8512/starlink-grpc-tools
- https://github.com/jason-tgz/dishylink
- https://github.com/EdenleeGitHub/scriptable-android

Original project: https://github.com/BenjaminArnulf/Starlink-Mini-Widget
MIT license; original embedded illustration unchanged; unofficial independent project.
