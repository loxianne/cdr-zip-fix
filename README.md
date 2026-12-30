# CDR.ZIP Fix

A lightweight Manifest V3 browser extension for Chromium browsers (Microsoft Edge, Chrome, Brave, Opera, Vivaldi) that automatically removes the unwanted `.zip` suffix appended to CorelDRAW (`.cdr`) downloads before they are saved to disk.

## Why Does This Happen?

Modern CorelDRAW `.cdr` files (X4 and newer) use an internal ZIP container structure. When platforms like WhatsApp Web detect that header and serve the file as `application/zip`, Chromium browsers automatically append `.zip` to match the MIME type—turning `design.cdr` into `design.cdr.zip`.

The file is not corrupted or re-compressed; this extension simply restores the proper filename on download.

## Supported Filename Patterns

| Downloaded As | Saved As |
| --- | --- |
| `design.cdr.zip` | `design.cdr` |
| `DESIGN.CDR.ZIP` | `DESIGN.CDR` |
| `folder/my file.cdr.zip` | `folder/my file.cdr` |
| `design.cdr (1).zip` | `design (1).cdr` |

Other downloads (such as `archive.zip`, `design.cdr`, or `file.pdf.zip`) are left untouched. Duplicate filenames use Chromium's `uniquify` conflict handling so existing files are never overwritten.

## Installation

1. Download `cdr-zip-fix-v1.0.0.zip` from the [latest release](https://github.com/loxianne/cdr-zip-fix/releases/latest).
2. Extract the `.zip` file to a permanent folder on your computer.
3. Open your browser's extensions page:
   - **Microsoft Edge:** `edge://extensions`
   - **Google Chrome:** `chrome://extensions`
   - **Brave:** `brave://extensions`
4. Turn on **Developer mode**.
5. Click **Load unpacked** and select the extracted folder (containing `manifest.json`).
6. Keep the extracted folder in place while the extension is loaded.

## Privacy & Permissions

- Requests only the `downloads` permission to rename matching downloads as they are saved.
- Works completely offline with zero telemetry, tracking, network requests, or external dependencies.

## License

Released under the [MIT License](LICENSE).
