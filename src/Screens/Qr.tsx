// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   Button,
//   TouchableOpacity,
//   SafeAreaView,
// } from "react-native";
// import {
//   Camera,
//   Code,
//   useCameraDevice,
//   useCameraPermission,
//   useCodeScanner,
// } from "react-native-vision-camera";

// // -------------------
// // Reusable QR Scanner
// // -------------------
// const QRScanner = ({ onScanned, onClose }: { onScanned: (val: string) => void; onClose: () => void }) => {
//   const device = useCameraDevice("back");
//   const { hasPermission, requestPermission } = useCameraPermission();

//   const codeScanner = useCodeScanner({
//     codeTypes: ["qr"],
//     onCodeScanned: (codes: Code[]) => {
//       if (codes.length > 0 && codes[0].value) {
//         onScanned(codes[0].value);
//       }
//     },
//   });

//   useEffect(() => {
//     requestPermission();
//   }, []);

//   if (!hasPermission) return <Text style={styles.centerText}>No camera permission</Text>;
//   if (device == null) return <Text style={styles.centerText}>No camera device found</Text>;

//   return (
//     <View style={styles.cameraContainer}>
//       <Camera
//         style={StyleSheet.absoluteFill}
//         device={device}
//         isActive={true}
//         codeScanner={codeScanner}
//       />
//       <SafeAreaView style={styles.overlay}>
//         <TouchableOpacity onPress={onClose} style={styles.closeButton}>
//           <Text style={styles.closeText}>✕</Text>
//         </TouchableOpacity>
//         <Text style={styles.scanInstruction}>Point camera at QR code</Text>
//       </SafeAreaView>
//     </View>
//   );
// };

// // -------------------
// // Main Screen
// // -------------------
// const Qr = () => {
//   const [scannedValue, setScannedValue] = useState<string>("");
//   const [showCamera, setShowCamera] = useState(false);

//   const handleScanned = (value: string) => {
//     setScannedValue(value);
//     setShowCamera(false); // auto-hide camera once scanned
//   };

//   return (
//     <View style={styles.container}>
//       {showCamera ? (
//         <QRScanner onScanned={handleScanned} onClose={() => setShowCamera(false)} />
//       ) : (
//         <View style={styles.resultContainer}>
//           <Text style={styles.resultText}>
//             {scannedValue ? `Scanned Value: ${scannedValue}` : "No QR scanned yet"}
//           </Text>
//           <Button title="Scan QR Code" onPress={() => setShowCamera(true)} />
//         </View>
//       )}
//     </View>
//   );
// };

// export default Qr;

// // -------------------
// // Styles
// // -------------------
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f9f9f9",
//   },
//   cameraContainer: {
//     flex: 1,
//     backgroundColor: "black",
//   },
//   overlay: {
//     position: "absolute",
//     top: 0,
//     width: "100%",
//     alignItems: "center",
//     paddingTop: 16,
//   },
//   closeButton: {
//     alignSelf: "flex-end",
//     marginRight: 20,
//     padding: 10,
//     backgroundColor: "rgba(0,0,0,0.5)",
//     borderRadius: 20,
//   },
//   closeText: {
//     fontSize: 18,
//     color: "white",
//   },
//   scanInstruction: {
//     marginTop: 10,
//     fontSize: 16,
//     color: "white",
//     fontWeight: "600",
//   },
//   resultContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//   },
//   resultText: {
//     fontSize: 18,
//     marginBottom: 20,
//     textAlign: "center",
//   },
//   centerText: {
//     flex: 1,
//     textAlign: "center",
//     textAlignVertical: "center",
//     fontSize: 18,
//   },
// });


import React, { useState } from 'react'
import { View, Text,Button, StyleSheet } from 'react-native'
import QRScanner from './Components/QRScanner';

const Qr = () => {
   const [scannedValue, setScannedValue] = useState<string>("");
  const [showScanner, setShowScanner] = useState(false);

  return (
    <View style={styles.container}>
      {showScanner ? (
        <QRScanner
          onScanned={(val) => {
            setScannedValue(val);
            setShowScanner(false);
          }}
          onClose={() => setShowScanner(false)}
        />
      ) : (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>
            {scannedValue ? `Scanned: ${scannedValue}` : "No QR scanned yet"}
          </Text>
          <Button title="Open QR Scanner" onPress={() => setShowScanner(true)} />
        </View>
      )}
    </View>
  );
};

export default Qr;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  resultContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  resultText: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
  },
});