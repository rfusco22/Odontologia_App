import React, { useEffect, useState } from 'react';
import { 
  View, Text, StyleSheet, FlatList, TouchableOpacity, 
  Alert, SafeAreaView, Modal, TextInput, ActivityIndicator 
} from 'react-native';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';

const AdminUsersScreen = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  
  // Estado para el formulario con el rol por defecto
  const [form, setForm] = useState({ nombre: '', email: '', password: '', rol: 'recepcion' });

  const roles = [
    { id: 'admin', label: 'Admin', icon: 'shield-checkmark' },
    { id: 'odontologo', label: 'Odontólogo', icon: 'medical' },
    { id: 'recepcion', label: 'Recepción', icon: 'calendar' },
  ];

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://192.168.68.55:3000/api/usuarios');
      setUsers(res.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleRegister = async () => {
    if (!form.nombre || !form.email || !form.password) {
      return Alert.alert("Campos incompletos", "Por favor llena toda la información.");
    }
    try {
      await axios.post('http://192.168.68.55:3000/api/auth/register', form);
      Alert.alert("🎉 Éxito", `El ${form.rol} ha sido registrado.`);
      setModalVisible(false);
      setForm({ nombre: '', email: '', password: '', rol: 'recepcion' });
      fetchUsers();
    } catch (e) {
      Alert.alert("Error", "No se pudo conectar con el servidor.");
    }
  };

  const openUserOptions = (user: any) => {
    Alert.alert(
        `Opciones: ${user.nombre}`,
        "Selecciona una acción",
        [
        { text: "Editar Datos", onPress: () => openEditModal(user) }, // 👈 AHORA SÍ FUNCIONA
        { text: "Eliminar", style: "destructive", onPress: () => confirmDelete(user) },
        { text: "Cancelar", style: "cancel" }
        ]
    );
    };

    const confirmDelete = (user: any) => {
    Alert.alert(
        "¿Estás seguro?",
        `Esta acción eliminará a ${user.nombre} de la base de datos de forma permanente.`,
        [
        { text: "No, cancelar", style: "cancel" },
        { 
            text: "Sí, eliminar", 
            style: "destructive", 
            onPress: async () => {
            try {
                await axios.delete(`http://192.168.68.55:3000/api/usuarios/${user.id}`);
                Alert.alert("Eliminado", "El usuario ha sido borrado con éxito.");
                fetchUsers(); // Refrescamos la lista
            } catch (e) {
                Alert.alert("Error", "No se pudo eliminar al usuario.");
            }
            } 
        }
        ]
    );
    };

  useEffect(() => { fetchUsers(); }, []);

  // 1. Agregamos un estado para saber qué ID estamos editando
    const [editingId, setEditingId] = useState<number | null>(null);

    // 2. Función para abrir el modal con datos cargados
    const openEditModal = (user: any) => {
    setForm({ 
        nombre: user.nombre, 
        email: user.email, 
        password: '', // Por seguridad la contraseña se deja vacía si no se va a cambiar
        rol: user.rol 
    });
    setEditingId(user.id);
    setModalVisible(true);
    };

    // 3. Función unificada para Guardar (Crear o Actualizar)
    const handleSave = async () => {
    if (!form.nombre || !form.email) {
        return Alert.alert("Error", "Nombre y Email son obligatorios.");
    }

    try {
        if (editingId) {
        // 📝 ACTUALIZAR (PUT)
        await axios.put(`http://192.168.68.55:3000/api/usuarios/${editingId}`, form);
        Alert.alert("Actualizado", "Los datos se han guardado con éxito.");
        } else {
        // 🆕 CREAR (POST)
        await axios.post('http://192.168.68.55:3000/api/auth/register', form);
        Alert.alert("Registrado", "Nuevo miembro añadido.");
        }
        
        setModalVisible(false);
        setEditingId(null);
        setForm({ nombre: '', email: '', password: '', rol: 'recepcion' });
        fetchUsers();
    } catch (e) {
        Alert.alert("Error", "No se pudo procesar la solicitud.");
    }
    };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Gestión de Personal</Text>
          <Text style={styles.subtitle}>Configura el equipo de la clínica</Text>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#3498db" style={{ marginTop: 50 }} />
        ) : (
          <FlatList
            data={users}
            keyExtractor={(item: any) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.userCard}>
                <View style={[styles.roleBadge, { backgroundColor: item.rol === 'admin' ? '#FEE2E2' : '#E0F2FE' }]}>
                   <Text style={[styles.roleText, { color: item.rol === 'admin' ? '#B91C1C' : '#0369A1' }]}>
                    {item.rol.substring(0, 3).toUpperCase()}
                   </Text>
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.userName}>{item.nombre}</Text>
                  <Text style={styles.userEmail}>{item.email}</Text>
                </View>
                <TouchableOpacity 
                    style={{ padding: 10 }} 
                    onPress={() => openUserOptions(item)} 
                    >
                    <Ionicons name="ellipsis-vertical" size={20} color="#94A3B8" />
                </TouchableOpacity>
              </View>
            )}
          />
        )}

        {/* --- CORRECCIÓN EN BOTÓN NUEVO MIEMBRO --- */}
        <TouchableOpacity 
          style={styles.addBtn} 
          onPress={() => {
            setEditingId(null); // Reseteamos modo edición
            setForm({ nombre: '', email: '', password: '', rol: 'recepcion' }); // Limpiamos campos
            setModalVisible(true);
          }}
        >
          <Ionicons name="add-circle" size={24} color="#fff" />
          <Text style={styles.addBtnText}>Nuevo Miembro</Text>
        </TouchableOpacity>

        <Modal animationType="slide" transparent visible={modalVisible}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>
                {editingId ? "Actualizar Miembro" : "Nuevo Miembro"}
              </Text>
              
              {/* --- CORRECCIÓN EN INPUTS (Añadido property 'value') --- */}
              <TextInput 
                placeholder="Nombre completo" 
                style={styles.input} 
                value={form.nombre} // 👈 Importante para que cargue al editar
                onChangeText={(t) => setForm({...form, nombre: t})}
              />
              <TextInput 
                placeholder="Correo electrónico" 
                style={styles.input} 
                value={form.email} // 👈 Importante para que cargue al editar
                autoCapitalize="none" 
                onChangeText={(t) => setForm({...form, email: t})}
              />
              <TextInput 
                placeholder={editingId ? "Contraseña (dejar vacío para no cambiar)" : "Contraseña"} 
                secureTextEntry 
                style={styles.input} 
                value={form.password}
                onChangeText={(t) => setForm({...form, password: t})}
              />
              
              <Text style={styles.labelSelect}>Asignar Rol:</Text>
              <View style={styles.roleSelector}>
                {roles.map((r) => (
                  <TouchableOpacity 
                    key={r.id}
                    style={[styles.roleChip, form.rol === r.id && styles.roleChipActive]}
                    onPress={() => setForm({...form, rol: r.id})}
                  >
                    <Ionicons name={r.icon as any} size={16} color={form.rol === r.id ? '#fff' : '#64748B'} />
                    <Text style={[styles.roleChipText, form.rol === r.id && styles.roleChipTextActive]}>{r.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                  <Text style={styles.cancelTxt}>Cancelar</Text>
                </TouchableOpacity>
                
                {/* --- CORRECCIÓN EN BOTÓN GUARDAR (Ahora usa handleSave) --- */}
                <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                  <Text style={styles.saveTxt}>Guardar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC' },
  container: { flex: 1, paddingHorizontal: 20 },
  header: { marginTop: 20, marginBottom: 25 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1E293B' },
  subtitle: { fontSize: 15, color: '#64748B', marginTop: 4 },
  userCard: { backgroundColor: '#fff', padding: 15, borderRadius: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#F1F5F9' },
  roleBadge: { width: 45, height: 45, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  roleText: { fontSize: 11, fontWeight: '800' },
  userName: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
  userEmail: { fontSize: 13, color: '#64748B' },
  addBtn: { backgroundColor: '#1E293B', padding: 18, borderRadius: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', position: 'absolute', bottom: 30, left: 20, right: 20 },
  addBtnText: { color: '#fff', fontWeight: 'bold', marginLeft: 10, fontSize: 16 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.6)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#fff', width: '90%', padding: 25, borderRadius: 32 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#1E293B' },
  input: { backgroundColor: '#F1F5F9', padding: 16, borderRadius: 16, marginBottom: 12, fontSize: 16 },
  labelSelect: { fontSize: 14, fontWeight: '700', color: '#64748B', marginBottom: 10, marginTop: 5 },
  roleSelector: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  roleChip: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', flex: 0.32, justifyContent: 'center' },
  roleChipActive: { backgroundColor: '#3498DB', borderColor: '#3498DB' },
  roleChipText: { fontSize: 11, fontWeight: '600', marginLeft: 5, color: '#64748B' },
  roleChipTextActive: { color: '#fff' },
  modalButtons: { flexDirection: 'row', gap: 10 },
  cancelBtn: { flex: 1, padding: 16, alignItems: 'center' },
  cancelTxt: { color: '#64748B', fontWeight: '600' },
  saveBtn: { flex: 2, backgroundColor: '#3498DB', padding: 16, borderRadius: 16, alignItems: 'center' },
  saveTxt: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});

export default AdminUsersScreen;