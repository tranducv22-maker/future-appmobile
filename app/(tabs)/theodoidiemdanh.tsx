import { CameraView, useCameraPermissions } from 'expo-camera';
import {
    Bell,
    Database,
    Layers,
    QrCode,
    Terminal,
    TriangleAlert,
    X
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    Modal,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

export default function AttendanceTracker() {
    // --- Logic Camera & Quét mã ---
    const [scanned, setScanned] = useState(false);
    const [cameraVisible, setCameraVisible] = useState(false);
    const [permission, requestPermission] = useCameraPermissions();

    const handleBarCodeScanned = ({ data }: { data: string }) => {
        setScanned(true);
        setCameraVisible(false);
        // Xử lý dữ liệu sau khi quét thành công
        Alert.alert("Điểm danh thành công", `Mã định danh: ${data}`, [
            { text: "OK", onPress: () => setScanned(false) }
        ]);
    };

    const openScanner = async () => {
        if (!permission?.granted) {
            const { granted } = await requestPermission();
            if (!granted) {
                Alert.alert("Lỗi", "Bạn cần cấp quyền Camera để quét mã QR.");
                return;
            }
        }
        setCameraVisible(true);
    };

    // --- Cấu hình biểu đồ tròn 94% ---
    const size = 160;
    const strokeWidth = 12;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const progress = 0.94;
    const strokeDashoffset = circumference - progress * circumference;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            {/* Modal hiển thị Camera Quét mã */}
           <Modal
    visible={cameraVisible}
    animationType="fade" // Fade giúp chuyển cảnh mượt hơn slide
    transparent={true}
    onRequestClose={() => setCameraVisible(false)}
>
    <View style={styles.cameraContainer}>
        <CameraView
            style={StyleSheet.absoluteFillObject}
            facing="back"
            onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
            barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        />

        {/* Lớp phủ Overlay thiết kế mới */}
        <View style={styles.overlayContainer}>
            {/* Phần trên mờ */}
            <View style={styles.maskDark} />

            <View style={styles.maskCenterRow}>
                {/* Bên trái mờ */}
                <View style={styles.maskDark} />
                
                {/* Vùng quét sáng trung tâm */}
                <View style={styles.scannerWindow}>
                    {/* 4 Góc khung quét thiết kế tinh tế */}
                    <View style={[styles.corner, styles.cornerTopLeft]} />
                    <View style={[styles.corner, styles.cornerTopRight]} />
                    <View style={[styles.corner, styles.cornerBottomLeft]} />
                    <View style={[styles.corner, styles.cornerBottomRight]} />
                    
                    {/* Đường quét Laser giả lập (Cố định hoặc có thể thêm Anim) */}
                    <View style={styles.laserLine} />
                </View>

                {/* Bên phải mờ */}
                <View style={styles.maskDark} />
            </View>

            {/* Phần dưới mờ chứa hướng dẫn và nút đóng */}
            <View style={[styles.maskDark, styles.maskBottom]}>
                <Text style={styles.instructionText}>Đưa mã QR vào vùng nhận diện</Text>
                
                <TouchableOpacity 
                    style={styles.closeBtnModern} 
                    onPress={() => setCameraVisible(false)}
                >
                    <X size={28} color="#fff" />
                    <Text style={styles.closeBtnText}>Hủy bỏ</Text>
                </TouchableOpacity>
            </View>
        </View>
    </View>
</Modal>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.brand}>
                    <View style={styles.logoBox}><Text style={styles.logoText}>TBD</Text></View>
                    <Text style={styles.brandName}>TBD University</Text>
                </View>
                <View style={styles.headerIcons}>
                    <Bell size={22} color="#64748b" />
                    <View style={styles.avatar}><Text style={styles.avatarLetter}>TV</Text></View>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
                <Text style={styles.mainTitle}>Theo dõi điểm danh</Text>
                <Text style={styles.subTitle}>Học kỳ 1 • Niên khóa 2024-2025</Text>

                {/* Banner Cảnh báo */}
                <View style={styles.alertBanner}>
                    <TriangleAlert size={18} color="#ba1a1a" fill="#ba1a1a20" />
                    <View style={{ flex: 1 }}>
                        <Text style={styles.alertTitle}>Cảnh báo học vụ</Text>
                        <Text style={styles.alertText}>Điểm danh môn Database hiện tại đang dưới 80%.</Text>
                    </View>
                </View>

                {/* Khu vực Biểu đồ */}
                <View style={styles.chartSection}>
                    <View style={styles.svgContainer}>
                        <Svg width={size} height={size}>
                            <G rotation="-90" origin={`${size/2}, ${size/2}`}>
                                <Circle cx={size/2} cy={size/2} r={radius} stroke="#e0e0ff" strokeWidth={strokeWidth} fill="none" />
                                <Circle 
                                    cx={size/2} cy={size/2} r={radius} stroke="#1a237e" strokeWidth={strokeWidth} 
                                    strokeDasharray={circumference} strokeDashoffset={strokeDashoffset}
                                    strokeLinecap="round" fill="none" 
                                />
                            </G>
                        </Svg>
                        <View style={styles.chartTextCenter}>
                            <Text style={styles.percentNumber}>94%</Text>
                            <Text style={styles.percentSub}>TỔNG QUÁT</Text>
                        </View>
                    </View>
                    <View style={styles.chartInfo}>
                        <Text style={styles.targetText}>Mục tiêu: <Text style={{fontWeight:'bold'}}>≥ 90%</Text></Text>
                        <Text style={styles.quoteText}>Bạn đang duy trì phong độ học tập rất tốt!</Text>
                    </View>
                </View>

                {/* Grid thống kê nhanh */}
                <View style={styles.statsGrid}>
                    <StatCard label="TỔNG SỐ BUỔI" value="120" />
                    <StatCard label="ĐÃ THAM GIA" value="112" isDark />
                    <StatCard label="VẮNG MẶT" value="4" color="#ba1a1a" />
                    <StatCard label="ĐI MUỘN" value="4" color="#d97706" />
                </View>

                <View style={styles.sectionHeader}>
                    <Layers size={16} color="#1a237e" />
                    <Text style={styles.sectionHeaderText}>Chi tiết theo môn học</Text>
                </View>

                <CourseCard 
                    title="Lập trình hướng đối tượng" code="CS201 • Thầy Nguyễn Văn A" 
                    percent="92%" icon={<Terminal size={20} color="#fff" />}
                    items={[{d:'24 Th10', s:'Có mặt'}, {d:'17 Th10', s:'Có mặt'}, {d:'10 Th10', s:'Muộn 10p'}, {d:'03 Th10', s:'Muộn 5p', w:true}]}
                />
                <CourseCard 
                    title="Mạng máy tính" code="CS201 • Thầy Nguyễn Trần Văn B" 
                    percent="99%" icon={<Terminal size={20} color="#fff" />}
                    items={[{d:'26 Th10', s:'Có mặt'}, {d:'19 Th10', s:'Có mặt'}, {d:'12 Th10', s:'Có mặt'}, {d:'05 Th10', s:'Có mặt'}]}
                />
                <CourseCard 
                    title="Cơ sở dữ liệu" code="CS302 • Cô Trần Thị B" 
                    percent="78%" isAlert icon={<Database size={20} color="#fff" />}
                    items={[{d:'25 Th10', s:'Vắng mặt', e:true}, {d:'18 Th10', s:'Vắng mặt', e:true}, {d:'11 Th10', s:'Có mặt'}, {d:'04 Th10', s:'Có mặt'}]}
                />
            </ScrollView>

            {/* Nút Quét mã QR - Đã gắn sự kiện mở Camera */}
            <TouchableOpacity style={styles.fab} onPress={openScanner}>
                <QrCode size={26} color="#fff" />
            </TouchableOpacity>

            {/* Bottom Tab Bar */}
            
        </SafeAreaView>
    );
}

// --- Component phụ ---
const StatCard = ({ label, value, isDark, color }: any) => (
    <View style={[styles.statCard, isDark && {backgroundColor:'#1a237e'}]}>
        <Text style={[styles.statLabel, isDark && {color:'#94a3b8'}]}>{label}</Text>
        <Text style={[styles.statValue, {color: color || (isDark ? '#fff' : '#1a237e')}]}>{value}</Text>
    </View>
);

const CourseCard = ({ title, code, percent, isAlert, icon, items }: any) => (
    <View style={[styles.courseCard, isAlert && {borderColor: '#ffdad6', borderWidth: 1}]}>
        <View style={[styles.courseHeader, isAlert && {backgroundColor: '#ba1a1a08'}]}>
            <View style={[styles.courseIcon, {backgroundColor: isAlert ? '#ba1a1a' : '#1a237e'}]}>{icon}</View>
            <View style={{flex: 1}}>
                <Text style={styles.courseTitle}>{title}</Text>
                <Text style={styles.courseSub}>{code}</Text>
            </View>
            <View style={{alignItems: 'flex-end'}}>
                <Text style={[styles.coursePercent, isAlert && {color: '#ba1a1a'}]}>{percent}</Text>
                <Text style={styles.coursePercentLabel}>{isAlert ? 'NGUY CƠ' : 'THAM DỰ'}</Text>
            </View>
        </View>
        <View style={styles.historyContainer}>
            {items.map((item: any, i: number) => (
                <View key={i} style={[styles.historyItem, {borderLeftColor: item.e ? '#ba1a1a' : (item.w ? '#d97706' : '#22c55e')}]}>
                    <Text style={styles.historyDate}>{item.d}</Text>
                    <Text style={[styles.historyStatus, item.e && {color: '#ba1a1a'}]}>{item.s}</Text>
                </View>
            ))}
        </View>
    </View>
);

const TabIcon = ({ icon, label, active }: any) => (
    <View style={styles.tabItem}>
        <View style={[styles.tabIconWrapper, active && {backgroundColor: '#1a237e10'}]}>{icon}</View>
        <Text style={[styles.tabLabel, active && {color: '#1a237e'}]}>{label}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f9f9f9' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#fff' },
    brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    logoBox: { backgroundColor: '#1a237e', padding: 5, borderRadius: 6 },
    logoText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
    brandName: { fontWeight: '800', color: '#1a237e', fontSize: 16 },
    headerIcons: { flexDirection: 'row', alignItems: 'center', gap: 15 },
    avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#1a237e', alignItems: 'center', justifyContent: 'center' },
    avatarLetter: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
    scrollBody: { padding: 20, paddingBottom: 100 },
    mainTitle: { fontSize: 26, fontWeight: '900', color: '#1a237e' },
    subTitle: { color: '#64748b', fontSize: 13, marginBottom: 20 },
    alertBanner: { flexDirection: 'row', backgroundColor: '#ffdad6', padding: 15, borderRadius: 16, gap: 12, marginBottom: 25 },
    alertTitle: { fontWeight: 'bold', color: '#410002', fontSize: 14 },
    alertText: { color: '#ba1a1a', fontSize: 12 },
    chartSection: { backgroundColor: '#fff', padding: 20, borderRadius: 24, alignItems: 'center', elevation: 2, marginBottom: 20 },
    svgContainer: { position: 'relative', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
    chartTextCenter: { position: 'absolute', alignItems: 'center' },
    percentNumber: { fontSize: 36, fontWeight: '900', color: '#1a237e' },
    percentSub: { fontSize: 10, color: '#94a3b8', fontWeight: 'bold' },
    chartInfo: { alignItems: 'center' },
    targetText: { fontSize: 13, color: '#1a237e' },
    quoteText: { fontSize: 11, color: '#64748b', fontStyle: 'italic', marginTop: 5 },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 30 },
    statCard: { width: (width - 50) / 2, backgroundColor: '#eee', padding: 16, borderRadius: 18 },
    statLabel: { fontSize: 9, fontWeight: 'bold', color: '#64748b', marginBottom: 5 },
    statValue: { fontSize: 22, fontWeight: 'bold' },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 15 },
    sectionHeaderText: { fontSize: 14, fontWeight: 'bold', color: '#1a237e' },
    courseCard: { backgroundColor: '#fff', borderRadius: 20, marginBottom: 15, overflow: 'hidden', elevation: 1 },
    courseHeader: { flexDirection: 'row', padding: 16, alignItems: 'center', gap: 12, backgroundColor: '#1a237e05' },
    courseIcon: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
    courseTitle: { fontWeight: 'bold', fontSize: 14, color: '#1a237e' },
    courseSub: { fontSize: 11, color: '#64748b' },
    coursePercent: { fontSize: 18, fontWeight: '900', color: '#1a237e' },
    coursePercentLabel: { fontSize: 8, color: '#94a3b8', fontWeight: 'bold' },
    historyContainer: { flexDirection: 'row', flexWrap: 'wrap', padding: 12, gap: 8 },
    historyItem: { flex: 1, minWidth: 100, backgroundColor: '#f8fafc', padding: 10, borderRadius: 10, borderLeftWidth: 4 },
    historyDate: { fontSize: 9, color: '#64748b', fontWeight: 'bold' },
    historyStatus: { fontSize: 13, fontWeight: 'bold', color: '#1a237e' },
    fab: { position: 'absolute', bottom: 100, right: 20, backgroundColor: '#1a237e', width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', elevation: 8 },
    tabBar: { position: 'absolute', bottom: 0, width: '100%', height: 80, backgroundColor: '#fff', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#f1f1f1' },
    tabItem: { alignItems: 'center' },
    tabIconWrapper: { padding: 8, borderRadius: 12, marginBottom: 4 },
    tabLabel: { fontSize: 10, fontWeight: '600', color: '#94a3b8' },

    // --- Styles cho Camera Quét mã ---
    
    // ... các style cũ giữ nguyên ...

    // --- Hệ thống Style Camera Hiện đại ---
    cameraContainer: {
        flex: 1,
        backgroundColor: '#000',
    },
    overlayContainer: {
        flex: 1,
    },
    maskDark: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)', // Làm mờ vùng không quét
    },
    maskCenterRow: {
        flexDirection: 'row',
        height: 260, // Kích thước vùng quét
    },
    scannerWindow: {
        width: 260,
        backgroundColor: 'transparent',
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
    },
    maskBottom: {
        flex: 1.5,
        alignItems: 'center',
        paddingTop: 30,
    },
    // Các góc khung quét màu xanh Neon
    corner: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderColor: '#4ade80', // Màu xanh Neon tinh tế
        borderWidth: 4,
    },
    cornerTopLeft: {
        top: 0,
        left: 0,
        borderBottomWidth: 0,
        borderRightWidth: 0,
        borderTopLeftRadius: 20,
    },
    cornerTopRight: {
        top: 0,
        right: 0,
        borderBottomWidth: 0,
        borderLeftWidth: 0,
        borderTopRightRadius: 20,
    },
    cornerBottomLeft: {
        bottom: 0,
        left: 0,
        borderTopWidth: 0,
        borderRightWidth: 0,
        borderBottomLeftRadius: 20,
    },
    cornerBottomRight: {
        bottom: 0,
        right: 0,
        borderTopWidth: 0,
        borderLeftWidth: 0,
        borderBottomRightRadius: 20,
    },
    laserLine: {
        width: '85%',
        height: 2,
        backgroundColor: '#4ade80',
        shadowColor: "#4ade80",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 5,
    },
    instructionText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
        textAlign: 'center',
        marginBottom: 40,
        opacity: 0.9,
    },
    closeBtnModern: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 25,
        paddingVertical: 12,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    closeBtnText: {
        color: '#fff',
        marginLeft: 8,
        fontSize: 16,
        fontWeight: 'bold',
    },
})
