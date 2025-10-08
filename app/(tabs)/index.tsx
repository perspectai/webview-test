import React, { useEffect } from "react";
import { PermissionsAndroid, Platform } from "react-native";
import { WebView } from "react-native-webview";

export default function App() {
  useEffect(() => {
    if (Platform.OS === "android") {
      requestPermissions();
    }
  }, []);

  async function requestPermissions() {
    try {
      await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      ]);
    } catch (err) {
      console.warn(err);
    }
  }

  return (
    <WebView
      source={{ uri: "https://app-pre-prod.perspect.ai/invite-verify/01K56A64XVZPDYHA5QEYCZ2E3G" }}
      style={{ flex: 1 }}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      mediaPlaybackRequiresUserAction={false}
      allowsInlineMediaPlayback={true}
      originWhitelist={["*"]}
      onPermissionRequest={(event: any) => {
        event.grant(event.resources);
      }}
    />
  );
}
