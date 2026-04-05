import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native'; // <--- Importa TouchableOpacity
import { View as MotiView } from 'moti';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';

// 1. IMPORTANTE: Recibe la prop { navigation }
const PacientesScreen = ({ navigation }: any) => {
  const [pacientes, setPacientes] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const loadPacientes = async () => {
      try {
        const res = await axios.get('http://192.168.68.55:3000/api/pacientes');
        setPacientes(res.data);
        setFiltered(res.data);
      } catch (error) {
        console.error("Error al cargar pacientes:", error);
      }
    };
    loadPacientes();
  }, []);

  const handleSearch = (text: string) => {
    const newData = pacientes.filter(item => {
      const itemData = item.nombre.toUpperCase();
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });
    setFiltered(newData);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Pacientes</Text>
      
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#CBD5E0" />
        <TextInput 
          placeholder="Buscar paciente..." 
          style={styles.input} 
          onChangeText={handleSearch}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 50 }}
          >
            {/* 2. CAMBIAMOS EL ESTILO AL TOUCHABLE Y AÑADIMOS EL ONPRESS */}
            <TouchableOpacity 
              style={styles.pCard}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('PacienteDetail', { paciente: item })}
            >
              <View style={styles.avatar}>
                 <Text style={styles.avatarTxt}>{item.nombre.charAt(0)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.pName}>{item.nombre}</Text>
                <Text style={styles.pCI}>CI: {item.cedula}</Text>
              </View>
              {/* Icono de flecha para indicar que es clickeable */}
              <Ionicons name="chevron-forward" size={20} color="#CBD5E0" />
            </TouchableOpacity>
          </MotiView>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBFDFF', paddingTop: 60, paddingHorizontal: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#1A365D', marginBottom: 20 },
  searchBox: { 
    flexDirection: 'row', 
    backgroundColor: '#EDF2F7', 
    padding: 15, 
    borderRadius: 16, 
    alignItems: 'center',
    marginBottom: 25
  },
  input: { marginLeft: 10, flex: 1, fontSize: 16 },
  pCard: { 
    backgroundColor: '#FFF', 
    padding: 18, 
    borderRadius: 18, 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EDF2F7',
    // Sombras para look profesional
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  avatar: { 
    width: 50, height: 50, 
    borderRadius: 25, 
    backgroundColor: '#4299E1', 
    justifyContent: 'center', 
    alignItems: 'center',
    marginRight: 15
  },
  avatarTxt: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
  pName: { fontSize: 18, fontWeight: '600', color: '#2D3748' },
  pCI: { color: '#A0AEC0', fontSize: 14 }
});

export default PacientesScreen;