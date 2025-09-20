import { Link } from "@react-navigation/native";
import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Linking,
} from "react-native";
import {
  Camera,
  Code,
  useCameraDevice,
  useCameraPermission,
  useCodeScanner,
} from "react-native-vision-camera";

interface QRScannerProps {
  onScanned: (value: string) => void;
  onClose: () => void;
}

const QRScanner: React.FC<QRScannerProps> = ({ onScanned, onClose }) => {
  const device = useCameraDevice("back");
  const { hasPermission, requestPermission, } = useCameraPermission();

  const codeScanner = useCodeScanner({
    codeTypes: ["qr"],
    onCodeScanned: (codes: Code[]) => {
      if (codes.length > 0 && codes[0].value) {
        onScanned(codes[0].value);
      }
    },
  });

  useEffect(() => {
    requestPermission();
  }, []);



  if (!hasPermission) {
    return (
      <View style={styles.centered}>
        <Text style={styles.infoText}>Camera permission is required</Text>
        <TouchableOpacity style={styles.retryButton} onPress={()=>Linking.openSettings()}>
          <Text style={styles.retryText}>Grant Permission</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (device == null) {
    return (
      <View style={styles.centered}>
        <Text style={styles.infoText}>No camera device found</Text>
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Camera View
  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        codeScanner={codeScanner}
      />
      <View style={styles.overlay}>
        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.scanInstruction}>Align QR code inside the frame</Text>
      </View>

      {/* Optional scan box overlay */}
      <View style={styles.scanBox} />
    </View>
  );
};

export default QRScanner;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#000",
  },
  infoText: {
    fontSize: 16,
    color: "#fff",
    marginVertical: 10,
    textAlign: "center",
  },
  retryButton: {
    backgroundColor: "#0078fe",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  retryText: {
    color: "#fff",
    fontSize: 16,
  },
  overlay: {
    position: "absolute",
    top: 0,
    width: "100%",
    alignItems: "center",
    paddingTop: 16,
  },
  closeBtn: {
    alignSelf: "flex-end",
    marginRight: 20,
    padding: 8,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
  },
  closeText: {
    fontSize: 18,
    color: "white",
  },
  scanInstruction: {
    marginTop: 10,
    fontSize: 16,
    color: "white",
    fontWeight: "600",
  },
  scanBox: {
    position: "absolute",
    top: "30%",
    left: "15%",
    width: "70%",
    height: "30%",
    borderWidth: 2,
    borderColor: "#00ffcc",
    borderRadius: 10,
  },
});
