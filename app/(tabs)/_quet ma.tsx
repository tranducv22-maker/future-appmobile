import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useEffect, useState } from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const QRScannerScreen = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    requestPermission();
  }, []);

  if (!permission) return <View />; // Đang tải quyền
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center' }}>Chúng tôi cần quyền truy cập Camera</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.button}>
          <Text style={{ color: '#0263D1' }}>Cho phép</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleBarCodeScanned = (scanningResult: any) => {
    setScanned(true);
    alert(`Đã quét mã: ${scanningResult.data}`);
    // Sau khi xử lý xong có thể setScanned(false) để quét tiếp
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <View style={styles.logoCircle}><Text style={styles.logoText}>TBD</Text></View>
          <Text style={styles.universityName}>THÁI BÌNH DƯƠNG</Text>
        </View>
        <TouchableOpacity><Ionicons name="notifications-outline" size={24} color="#64748B" /></TouchableOpacity>
      </View>

      {/* CAMERA VIEW */}
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        enableTorch={flash}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      >
        {/* OVERLAY MỜ */}
        <View style={styles.overlay}>
          <View style={styles.unfocusedContainer}></View>
          <View style={styles.middleContainer}>
            <View style={styles.unfocusedContainer}></View>
            {/* KHUNG QUÉT */}
            <View style={styles.focusedContainer}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
              
              {/* HIỆU ỨNG TIA QUÉT */}
              <View style={styles.scanLine} />
            </View>
            <View style={styles.unfocusedContainer}></View>
          </View>
          <View style={styles.unfocusedContainer}>
             <Text style={styles.instructionTitle}>Điểm danh thông minh</Text>
             <Text style={styles.instructionSub}>Đưa mã QR vào khung để điểm danh</Text>
             
             <View style={styles.statusBadge}>
                <View style={styles.dot} />
                <Text style={styles.statusText}>Đang chờ quét...</Text>
             </View>
          </View>
        </View>

        {/* BOTTOM CONTROLS */}
        <View style={styles.bottomControls}>
          <TouchableOpacity style={styles.controlBtn} onPress={() => setFlash(!flash)}>
            <MaterialCommunityIcons name={flash ? "flashlight" : "flashlight-off"} size={24} color="white" />
            <Text style={styles.controlText}>BẬT ĐÈN FLASH</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlBtn}>
            <MaterialCommunityIcons name="keyboard-outline" size={24} color="white" />
            <Text style={styles.controlText}>NHẬP MÃ TAY</Text>
          </TouchableOpacity>
        </View>
      </CameraView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    paddingVertical: 15, 
    backgroundColor: 'rgba(255,255,255,0.9)',
    zIndex: 10
  },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  logoCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#EF4444', justifyContent: 'center', alignItems: 'center' },
  logoText: { color: 'white', fontSize: 6, fontWeight: 'bold' },
  universityName: { marginLeft: 8, fontWeight: 'bold', color: '#1E40AF', fontSize: 13 },
  
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  unfocusedContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  middleContainer: { flexDirection: 'row', height: 250 },
  focusedContainer: { width: 250, height: 250, position: 'relative' },
  
  // Vẽ 4 góc của khung quét
  corner: { position: 'absolute', width: 40, height: 40, borderColor: '#60A5FA', borderWidth: 4 },
  topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 20 },
  topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 20 },
  bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 20 },
  bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 20 },
  
  scanLine: { position: 'absolute', width: '90%', height: 2, backgroundColor: '#60A5FA', top: '50%', alignSelf: 'center', shadowColor: '#60A5FA', shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
  
  instructionTitle: { color: 'white', fontSize: 20, fontWeight: 'bold', marginTop: 20 },
  instructionSub: { color: 'rgba(255,255,255,0.7)', fontSize: 14, marginTop: 8 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, marginTop: 25 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#60A5FA', marginRight: 8 },
  statusText: { color: 'white', fontSize: 12 },

  bottomControls: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    paddingBottom: 40, 
    position: 'absolute', 
    bottom: 0, 
    width: '100%' 
  },
  controlBtn: { alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', padding: 15, borderRadius: 16, width: width * 0.4 },
  controlText: { color: 'white', fontSize: 10, fontWeight: 'bold', marginTop: 8 },
  button: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.2)' }
});

export default QRScannerScreen;