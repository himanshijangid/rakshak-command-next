#!/usr/bin/env bash
set -euo pipefail

# Independent native Android pilot of the existing RCSS Guard Portal.
# No credentials, signing secrets, employee information, or private server data are bundled.
SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
[ -n "$SDK" ] || { echo "Android SDK is required"; exit 1; }
TOOLS="$SDK/build-tools/35.0.0"
PLATFORM="$SDK/platforms/android-35/android.jar"
[ -f "$PLATFORM" ] && [ -x "$TOOLS/aapt2" ] && [ -x "$TOOLS/d8" ] && [ -x "$TOOLS/apksigner" ] || { echo "Install android-35 and build-tools 35.0.0"; exit 1; }
OUT="${1:-rcss-android-output}"
mkdir -p "$OUT"
OUT="$(cd "$OUT" && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$WORK"/{res/drawable-nodpi,res/values,src/in/rakshakcommand/guard/pilot,classes,dex}
cat > "$WORK/AndroidManifest.xml" <<'MANIFEST'
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="in.rakshakcommand.guard.pilot"
    android:versionCode="4" android:versionName="1.3-pilot">
    <uses-sdk android:minSdkVersion="24" android:targetSdkVersion="34"/>
    <uses-permission android:name="android.permission.INTERNET"/>
    <uses-permission android:name="android.permission.CAMERA"/>
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/>
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>
    <uses-feature android:name="android.hardware.camera" android:required="false"/>
    <uses-feature android:name="android.hardware.location.gps" android:required="false"/>
    <application android:label="RCSS Guard App (Pilot)" android:icon="@drawable/rcss_icon"
      android:theme="@style/AppTheme" android:usesCleartextTraffic="false" android:allowBackup="false"
      android:supportsRtl="true" android:debuggable="false">
      <activity android:name=".MainActivity" android:exported="true" android:configChanges="orientation|screenSize|keyboardHidden"
          android:windowSoftInputMode="adjustResize">
        <intent-filter>
            <action android:name="android.intent.action.MAIN"/>
            <category android:name="android.intent.category.LAUNCHER"/>
        </intent-filter>
      </activity>
    </application>
</manifest>
MANIFEST
cat > "$WORK/res/values/styles.xml" <<'STYLES'
<resources>
    <style name="AppTheme" parent="android:style/Theme.Material.Light.NoActionBar">
        <item name="android:colorAccent">#D8A520</item>
        <item name="android:statusBarColor">#191B1D</item>
        <item name="android:navigationBarColor">#191B1D</item>
        <item name="android:windowLightStatusBar">false</item>
        <item name="android:windowBackground">#F4F5F7</item>
    </style>
</resources>
STYLES
cat > "$WORK/src/in/rakshakcommand/guard/pilot/MainActivity.java" <<'JAVA'
package in.rakshakcommand.guard.pilot;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.net.Uri;
import android.net.http.SslError;
import android.os.Bundle;
import android.os.Build;
import android.webkit.CookieManager;
import android.webkit.GeolocationPermissions;
import android.webkit.PermissionRequest;
import android.webkit.SslErrorHandler;
import android.webkit.WebChromeClient;
import android.webkit.ValueCallback;
import java.util.ArrayList;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.util.Arrays;

public class MainActivity extends Activity {
    private static final String HOST = "rakshak-command-operations.laceyorbit2048.chatgpt.site";
    private static final String HOME = "https://" + HOST + "/guard";
    private static final int CAMERA_CODE = 21;
    private static final int LOCATION_CODE = 22;
    private static final int MEDIA_CODE = 23;
    private ValueCallback<Uri[]> mediaPending;
    private boolean mediaPhotos;
    private WebView web;
    private PermissionRequest cameraPending;
    private String locationOrigin;
    private GeolocationPermissions.Callback locationPending;
    private boolean permissionInProgress;

    private boolean trustedOrigin(Uri uri) {
        return uri != null && "https".equalsIgnoreCase(uri.getScheme())
            && HOST.equalsIgnoreCase(uri.getHost())
            && (uri.getPort() == -1 || uri.getPort() == 443)
            && uri.getUserInfo() == null;
    }

    private boolean trustedPage(Uri uri) {
        if (!trustedOrigin(uri)) return false;
        String path = uri.getPath();
        return "/guard".equals(path) || "/guard/forgot-password".equals(path)
            || "/install".equals(path);
    }

    private boolean activeTrusted() {
        return web != null && web.getUrl() != null && trustedPage(Uri.parse(web.getUrl()));
    }

    private boolean granted(String permission) {
        return checkSelfPermission(permission) == PackageManager.PERMISSION_GRANTED;
    }

    private void message(String text) {
        Toast.makeText(this, text, Toast.LENGTH_LONG).show();
    }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        setContentView(web);
        WebView.setWebContentsDebuggingEnabled(false);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setGeolocationEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(false);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setSaveFormData(false);
        settings.setUserAgentString(settings.getUserAgentString() + " RCSSGuardAndroid/1.3-pilot");
        if (Build.VERSION.SDK_INT >= 26) settings.setSafeBrowsingEnabled(true);
        CookieManager cookies = CookieManager.getInstance();
        cookies.setAcceptCookie(true);
        cookies.setAcceptThirdPartyCookies(web, false);

        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                if (!req.isForMainFrame()) return false;
                return navigate(req.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return navigate(Uri.parse(url));
            }
            @Override public void onPageStarted(WebView v, String u, Bitmap icon) {
                if (u != null && !trustedPage(Uri.parse(u))) {
                    v.stopLoading();
                    v.loadUrl(HOME);
                }
            }
            @Override public void onPageFinished(WebView v, String u) {
                CookieManager.getInstance().flush();
            }
            @Override public void onReceivedSslError(WebView v, SslErrorHandler handler, SslError e) {
                handler.cancel();
                message("Secure connection could not be verified. Check your internet and try again.");
            }
            @Override public void onReceivedError(WebView v, WebResourceRequest req, WebResourceError error) {
                if (req.isForMainFrame() && trustedPage(req.getUrl())) {
                    message("Connection unavailable. Connect to the internet and reopen RCSS Guard App.");
                }
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (!activeTrusted() || !"/guard".equals(Uri.parse(web.getUrl()).getPath())) {
                    callback.onReceiveValue(null); return true;
                }
                if (mediaPending != null) { mediaPending.onReceiveValue(null); mediaPending = null; }
                String accepts = String.join(",", params.getAcceptTypes()).toLowerCase(java.util.Locale.ROOT);
                mediaPhotos = accepts.contains("image/");
                boolean video = accepts.contains("video/");
                if (mediaPhotos == video) { callback.onReceiveValue(null); return true; }
                Intent pick = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                pick.addCategory(Intent.CATEGORY_OPENABLE);
                pick.setType(mediaPhotos ? "image/*" : "video/*");
                pick.putExtra(Intent.EXTRA_MIME_TYPES, mediaPhotos ? new String[]{"image/jpeg","image/png","image/webp"} : new String[]{"video/mp4","video/webm"});
                pick.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, mediaPhotos && params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                pick.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                mediaPending = callback;
                try { startActivityForResult(pick, MEDIA_CODE); }
                catch (Exception e) { mediaPending = null; callback.onReceiveValue(null); message("Could not open the media picker."); }
                return true;
            }

            @Override public void onPermissionRequest(PermissionRequest request) {
                runOnUiThread(() -> {
                    if (!activeTrusted() || !trustedOrigin(request.getOrigin())
                        || !Arrays.asList(request.getResources()).contains(PermissionRequest.RESOURCE_VIDEO_CAPTURE)) {
                        request.deny();
                        return;
                    }
                    if (granted(Manifest.permission.CAMERA)) {
                        request.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
                        return;
                    }
                    if (permissionInProgress) { request.deny(); return; }
                    permissionInProgress = true;
                    cameraPending = request;
                    requestPermissions(new String[]{Manifest.permission.CAMERA}, CAMERA_CODE);
                });
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest request) {
                if (cameraPending == request) cameraPending = null;
            }
            @Override public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                if (!activeTrusted() || !trustedOrigin(Uri.parse(origin))) {
                    callback.invoke(origin, false, false);
                    return;
                }
                if (granted(Manifest.permission.ACCESS_FINE_LOCATION) || granted(Manifest.permission.ACCESS_COARSE_LOCATION)) {
                    callback.invoke(origin, true, false);
                    return;
                }
                if (permissionInProgress) { callback.invoke(origin, false, false); return; }
                permissionInProgress = true;
                locationPending = callback;
                locationOrigin = origin;
                requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, LOCATION_CODE);
            }
            @Override public void onGeolocationPermissionsHidePrompt() {
                // Do not preserve or automatically re-grant location permissions for a hidden prompt.
                locationPending = null; locationOrigin = null;
            }
        });
        web.loadUrl(HOME);
    }

    private boolean navigate(Uri uri) {
        if (trustedPage(uri)) return false;
        if (trustedOrigin(uri) && (uri.getPath() == null || "/".equals(uri.getPath()))) {
            web.loadUrl(HOME);
            return true;
        }
        if ("tel".equals(uri.getScheme()) && "8003001702".equals(uri.getSchemeSpecificPart())) {
            try { startActivity(new Intent(Intent.ACTION_DIAL, uri)); }
            catch (Exception e) { message("Call the RCSS office at 8003001702."); }
        } else if ("https".equalsIgnoreCase(uri.getScheme())
                   && ("rakshakcommand.in".equalsIgnoreCase(uri.getHost()) || "www.rakshakcommand.in".equalsIgnoreCase(uri.getHost()))) {
            try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); }
            catch (Exception e) { message("Open rakshakcommand.in in your browser."); }
        }
        return true;
    }

    @Override public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(code, permissions, results);
        if (code != CAMERA_CODE && code != LOCATION_CODE) return;
        permissionInProgress = false;
        if (code == CAMERA_CODE) {
            PermissionRequest pending = cameraPending;
            cameraPending = null;
            if (pending != null) {
                if (activeTrusted() && trustedOrigin(pending.getOrigin()) && granted(Manifest.permission.CAMERA))
                    pending.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
                else pending.deny();
            }
        } else if (code == LOCATION_CODE) {
            GeolocationPermissions.Callback pending = locationPending;
            String origin = locationOrigin;
            locationPending = null; locationOrigin = null;
            if (pending != null) {
                boolean allow = activeTrusted() && origin != null && trustedOrigin(Uri.parse(origin))
                    && (granted(Manifest.permission.ACCESS_FINE_LOCATION) || granted(Manifest.permission.ACCESS_COARSE_LOCATION));
                pending.invoke(origin, allow, false);
                if (allow && !granted(Manifest.permission.ACCESS_FINE_LOCATION))
                    message("Enable precise location in app settings for accurate attendance.");
            }
        }
    }

    @Override protected void onActivityResult(int requestCode, int resultCode, Intent result) {
        super.onActivityResult(requestCode, resultCode, result);
        if (requestCode != MEDIA_CODE) return;
        ValueCallback<Uri[]> pending = mediaPending;
        mediaPending = null;
        if (pending == null) return;
        if (resultCode != RESULT_OK || result == null || !activeTrusted()) { pending.onReceiveValue(null); return; }
        ArrayList<Uri> selected = new ArrayList<>();
        android.content.ClipData clip = result.getClipData();
        if (clip != null) for (int i=0; i<clip.getItemCount(); i++) selected.add(clip.getItemAt(i).getUri());
        else if (result.getData() != null) selected.add(result.getData());
        if (selected.isEmpty() || selected.size() > (mediaPhotos ? 3 : 1)) {
            message("Select up to three photos or one video."); pending.onReceiveValue(null); return;
        }
        try {
            for (Uri uri : selected) {
                if (uri == null || !"content".equals(uri.getScheme())) { pending.onReceiveValue(null); return; }
                String mime = getContentResolver().getType(uri);
                if (!(mediaPhotos ? Arrays.asList("image/jpeg","image/png","image/webp").contains(mime) : Arrays.asList("video/mp4","video/webm").contains(mime))) {
                    message("Choose supported JPEG, PNG, WebP, MP4 or WebM files."); pending.onReceiveValue(null); return;
                }
            }
            pending.onReceiveValue(selected.toArray(new Uri[0]));
        } catch (Exception e) { pending.onReceiveValue(null); message("Unable to read selected media."); }
    }

    @Override protected void onPause() {
        super.onPause();
        if (web != null) web.onPause();
        CookieManager.getInstance().flush();
    }
    @Override protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }
    @Override public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack();
        else new AlertDialog.Builder(this).setMessage("Close RCSS Guard App?")
            .setNegativeButton("Cancel", null).setPositiveButton("Close", (d, w) -> finish()).show();
    }
    @Override protected void onDestroy() {
        if (mediaPending != null) { mediaPending.onReceiveValue(null); mediaPending = null; }
        if (cameraPending != null) cameraPending.deny();
        if (locationPending != null && locationOrigin != null) locationPending.invoke(locationOrigin, false, false);
        if (web != null) { web.stopLoading(); web.destroy(); web = null; }
        super.onDestroy();
    }
}
JAVA
base64 -d > "$WORK/res/drawable-nodpi/rcss_icon.png" <<'ICON'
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
ICON
"$TOOLS/aapt2" compile --dir "$WORK/res" -o "$WORK/resources.zip"
"$TOOLS/aapt2" link -o "$WORK/unsigned.apk" -I "$PLATFORM" --manifest "$WORK/AndroidManifest.xml" "$WORK/resources.zip"
javac --release 8 -classpath "$PLATFORM" -d "$WORK/classes" "$WORK/src/in/rakshakcommand/guard/pilot/MainActivity.java"
jar cf "$WORK/program.jar" -C "$WORK/classes" .
"$TOOLS/d8" --lib "$PLATFORM" --min-api 24 --output "$WORK/dex" "$WORK/program.jar"
(cd "$WORK/dex" && zip -q "$WORK/unsigned.apk" classes.dex)
"$TOOLS/zipalign" -f -p 4 "$WORK/unsigned.apk" "$WORK/aligned.apk"
# TEST BUILD ONLY: ephemeral signing key, no release credentials in GitHub.
# The pilot package intentionally differs from the future signed production package.
keytool -genkeypair -keystore "$WORK/pilot.jks" -storepass android -keypass android -alias rcsspilot \
 -keyalg RSA -keysize 2048 -validity 3650 -dname "CN=RCSS Android Pilot,O=Rakshak Command"
"$TOOLS/apksigner" sign --ks "$WORK/pilot.jks" --ks-key-alias rcsspilot --ks-pass pass:android --key-pass pass:android \
 --out "$OUT/RCSS-Guard-Pilot.apk" "$WORK/aligned.apk"
"$TOOLS/apksigner" verify --verbose --print-certs "$OUT/RCSS-Guard-Pilot.apk"
"$TOOLS/aapt" dump badging "$OUT/RCSS-Guard-Pilot.apk" | sed -n '1,22p'
(cd "$OUT" && sha256sum RCSS-Guard-Pilot.apk > RCSS-Guard-Pilot.apk.sha256)
echo "Signed Android pilot APK ready: $OUT/RCSS-Guard-Pilot.apk"
