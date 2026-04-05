import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import Svg, { G } from 'react-native-svg';
import DienteClinico from '../components/DienteClinico';

const { width } = Dimensions.get('window');

const OdontogramaScreen = ({ navigation }: any) => {
  const [dientes, setDientes] = useState({});

  // Configuración FDI por arcadas
  const arcadaSup = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
  const arcadaInf = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

  const cambiarEstado = (num: number) => {
    const estados = ['sano', 'caries', 'tratado', 'ausente'];
    const actual = dientes[num] || 'sano';
    const next = estados[(estados.indexOf(actual) + 1) % estados.length];
    setDientes(p => ({ ...p, [num]: next }));
  };

  // 📐 MATEMÁTICAS PARA LA ARCADA PERFECTA
  const getTransform = (index: number, isUpper: boolean) => {
    const total = 16;
    const radioX = width * 0.40; // Apertura lateral
    const radioY = 80;           // Profundidad del arco
    const centerX = width * 0.42; 
    
    // Distribución en abanico
    const angle = (Math.PI / (total - 1)) * index;
    
    const x = centerX + radioX * Math.cos(angle + Math.PI);
    const y = isUpper 
      ? 120 - radioY * Math.sin(angle) // Curva hacia arriba
      : 20 + radioY * Math.sin(angle);  // Curva hacia abajo

    return `translate(${x}, ${y}) scale(0.6)`;
  };

  return (
    <View style={styles.container}>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* ARCADA SUPERIOR */}
        <View style={styles.cardArcada}>
          <View style={styles.labelRow}>
            <Text style={styles.quadLabel}>SD</Text>
            <Text style={styles.quadLabel}>SI</Text>
          </View>
          <Svg height="200" width={width}>
            {arcadaSup.map((num, i) => (
              <G key={num} transform={getTransform(i, true)}>
                <DienteClinico 
                  numero={num} 
                  estado={dientes[num] || 'sano'} 
                  onPress={() => cambiarEstado(num)} 
                />
              </G>
            ))}
          </Svg>
        </View>

        <View style={styles.spacer} />

        {/* ARCADA INFERIOR */}
        <View style={styles.cardArcada}>
          <Svg height="200" width={width}>
            {arcadaInf.map((num, i) => (
              <G key={num} transform={getTransform(i, false)}>
                <DienteClinico 
                  numero={num} 
                  estado={dientes[num] || 'sano'} 
                  onPress={() => cambiarEstado(num)} 
                />
              </G>
            ))}
          </Svg>
          <View style={styles.labelRow}>
            <Text style={styles.quadLabel}>ID</Text>
            <Text style={styles.quadLabel}>II</Text>
          </View>
        </View>

        {/* LEYENDA TIPO CHIPS (MÁS MODERNA) */}
        <View style={styles.legend}>
          <View style={styles.legItem}><View style={[styles.dot, {backgroundColor: '#E74C3C'}]} /><Text style={styles.legTxt}>Caries</Text></View>
          <View style={styles.legItem}><View style={[styles.dot, {backgroundColor: '#3498DB'}]} /><Text style={styles.legTxt}>Tratado</Text></View>
          <View style={styles.legItem}><View style={[styles.dot, {backgroundColor: '#BDC3C7'}]} /><Text style={styles.legTxt}>Ausente</Text></View>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.saveBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.saveBtnText}>Guardar Odontograma 🦷</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { paddingTop: 15, paddingHorizontal: 25, paddingBottom: 15, backgroundColor: '#FFF' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1E293B' },
  headerSubtitle: { fontSize: 13, color: '#64748B', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
  scroll: { paddingBottom: 40 },
  cardArcada: { 
    backgroundColor: '#FFF', 
    marginHorizontal: 12, 
    borderRadius: 30, 
    paddingVertical: 20,
    marginTop: 15,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 15, elevation: 3,
    borderWidth: 1, borderColor: '#F1F5F9'
  },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 40, marginBottom: -10 },
  quadLabel: { fontSize: 10, fontWeight: 'bold', color: '#94A3B8' },
  spacer: { height: 10 },
  legend: { flexDirection: 'row', justifyContent: 'center', marginTop: 25 },
  legItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 12, backgroundColor: '#FFF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#F1F5F9' },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  legTxt: { fontSize: 12, color: '#475569', fontWeight: '600' },
  saveBtn: { backgroundColor: '#3498DB', margin: 25, padding: 18, borderRadius: 18, alignItems: 'center', shadowColor: '#3498DB', shadowOpacity: 0.3, shadowRadius: 10 },
  saveBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});

export default OdontogramaScreen;