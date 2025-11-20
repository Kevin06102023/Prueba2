import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  Alert
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "@react-navigation/native";

export default function Home() {
  const [image, setImage] = useState("https://picsum.photos/200");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [edad, setEdad] = useState("");
  const [correo, setCorreo] = useState("");
  
  const navigation = useNavigation();

  // Seleccionar imagen de galería
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // Tomar foto con cámara
  const takePhoto = async () => {
    const permiso = await ImagePicker.requestCameraPermissionsAsync();
    if (permiso.status !== "granted") {
      return Alert.alert("Permiso denegado", "La cámara necesita permisos.");
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Bienvenido</Text>
      <Text style={styles.subtitle}>Edita tu perfil</Text>

      {/* Imagen de perfil */}
      <Image source={{ uri: image }} style={styles.profileImage} />

      {/* Botones para cambiar imagen */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.btn} onPress={pickImage}>
          <Text style={styles.btnText}>Elegir de galería</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={takePhoto}>
          <Text style={styles.btnText}>Tomar foto</Text>
        </TouchableOpacity>
      </View>

      {/* Inputs */}
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={styles.input}
        placeholder="Apellido"
        value={apellido}
        onChangeText={setApellido}
      />
      <TextInput
        style={styles.input}
        placeholder="Edad"
        keyboardType="numeric"
        value={edad}
        onChangeText={setEdad}
      />
      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        keyboardType="email-address"
        value={correo}
        onChangeText={setCorreo}
      />

      {/* Botón para ir a Json */}
      <TouchableOpacity
        style={styles.jsonBtn}
        onPress={() => navigation.navigate("Json")}
      >
        <Text style={styles.btnText}>Ver Usuarios Aleatorios</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    alignItems: "center",
    backgroundColor: "#f0f4ff",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2b22b1",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: "#444",
  },
  profileImage: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#2b22b1",
  },
  buttonsContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  btn: {
    backgroundColor: "#2b22b1",
    padding: 10,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  btnSecondary: {
    backgroundColor: "#4e48d4",
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
  input: {
    width: "80%",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  jsonBtn: {
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
  },
});
