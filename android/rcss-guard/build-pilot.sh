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
    android:versionCode="1" android:versionName="1.0-pilot">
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
KzAwOjAwTsIsMwAAAABJRU5ErkJggg==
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
