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
    android:versionCode="2" android:versionName="1.1-pilot">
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
        settings.setUserAgentString(settings.getUserAgentString() + " RCSSGuardAndroid/1.0-pilot");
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
        if (cameraPending != null) cameraPending.deny();
        if (locationPending != null && locationOrigin != null) locationPending.invoke(locationOrigin, false, false);
        if (web != null) { web.stopLoading(); web.destroy(); web = null; }
        super.onDestroy();
    }
}
JAVA
base64 -d > "$WORK/res/drawable-nodpi/rcss_icon.png" <<'ICON'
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
jv9Hx/8F+Gw+p1R8nRUAAAAASUVORK5CYII=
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
