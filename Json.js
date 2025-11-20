import React, { useEffect, useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Pressable, 
  Image, 
  Modal, 
  Switch, 
  Animated 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Json() {
  const navigation = useNavigation();
  const [users, setUsers] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showExtra, setShowExtra] = useState(false);
  const [loading, setLoading] = useState(true);

  // Animated progress bar
  const progress = useRef(new Animated.Value(0)).current;

  const toggleSwitch = () => setShowExtra(prev => !prev);

  useEffect(() => {
    // Simulamos progreso en 4 segundos
    Animated.timing(progress, {
      toValue: 1, // 100%
      duration: 4000,
      useNativeDriver: false,
    }).start(() => {
      // Cuando termina la animación, cargamos usuarios
      fetchUsers();
    });
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('https://randomuser.me/api/?results=15');
      const json = await response.json();
      const sorted = json.results.sort((a, b) =>
        a.name.last.localeCompare(b.name.last)
      );
      setUsers(sorted);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const renderUser = ({ item }) => (
    <Pressable style={styles.card} onPress={() => { setSelectedUser(item); setModalVisible(true); }}>
      <Image source={{ uri: item.picture.thumbnail }} style={styles.thumbnail} />
      <Text style={styles.name}>{item.name.first} {item.name.last}</Text>
    </Pressable>
  );

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.backText}>Volver al Home</Text>
      </Pressable>

      {loading ? (
        <View style={styles.progressContainer}>
          <Text style={{marginBottom: 10}}>Cargando usuarios...</Text>
          <View style={styles.progressBackground}>
            <Animated.View style={[styles.progressBar, { width: progressWidth }]} />
          </View>
        </View>
      ) : (
        <FlatList
          data={users}
          keyExtractor={item => item.login.uuid}
          renderItem={renderUser}
        />
      )}

      {/* Modal */}
      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {selectedUser && (
              <>
                <Image source={{ uri: selectedUser.picture.large }} style={styles.modalImage} />
                <Text style={styles.modalTitle}>{selectedUser.name.first} {selectedUser.name.last}</Text>
                <Text>Username: {selectedUser.login.username}</Text>
                <Text>Email: {selectedUser.email}</Text>
                {showExtra && (
                  <>
                    <Text>Sexo: {selectedUser.gender}</Text>
                    <Text>Cumpleaños: {selectedUser.dob.date.slice(0,10)}</Text>
                    <Text>País: {selectedUser.location.country}</Text>
                  </>
                )}
                <Pressable style={styles.buttonClose} onPress={() => setModalVisible(false)}>
                  <Text style={styles.textStyle}>Cerrar</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, backgroundColor: '#f0f0f0' },
  backButton: { backgroundColor: '#222', padding: 12, borderRadius: 10, marginBottom: 15 },
  backText: { color: 'white', textAlign: 'center', fontWeight: 'bold' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 15, marginVertical: 8, borderRadius: 12, elevation: 5 },
  thumbnail: { width: 60, height: 60, borderRadius: 50, marginRight: 15 },
  name: { fontSize: 18, fontWeight: 'bold' },
  progressContainer: { justifyContent: 'center', alignItems: 'center', marginTop: 50 },
  progressBackground: { width: '100%', height: 20, backgroundColor: '#ddd', borderRadius: 10 },
  progressBar: { height: '100%', backgroundColor: '#4A90E2', borderRadius: 10 },
  centeredView: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalView: { backgroundColor: 'white', padding: 25, borderRadius: 15, width: '80%', alignItems: 'center' },
  modalImage: { width: 150, height: 150, borderRadius: 100, marginBottom: 10 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  buttonClose: { marginTop: 20, backgroundColor: '#2196F3', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  textStyle: { color: 'white', fontWeight: 'bold' },
});
