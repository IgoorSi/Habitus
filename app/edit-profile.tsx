import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { updateProfile } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { auth, db } from "../firebaseConfig";

export default function EditProfile() {
  const user = auth.currentUser;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.displayName || "");
      setEmail(user.email || "");
      setImage(user.photoURL || null);
    }
  }, []);

  async function pickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permissão necessária", "Permita acesso à galeria.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  }

  async function handleSave() {
    try {
      if (!user) {
        Alert.alert("Erro", "Usuário não encontrado");
        return;
      }

      if (!name.trim()) {
        Alert.alert("Atenção", "Digite um nome válido");
        return;
      }

      setLoading(true);

      await updateProfile(user, {
        displayName: name.trim(),
        photoURL: image || null,
      });

      await updateDoc(doc(db, "users", user.uid), {
        name: name.trim(),
        photoURL: image || null,
      });

      Alert.alert("Sucesso", "Perfil atualizado com sucesso!");

      router.back();
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível salvar as alterações");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 80 }}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back-outline" size={30} color="#0f172a" />
      </TouchableOpacity>

      <Text style={styles.title}>Editar Perfil</Text>

      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          {image ? (
            <Image source={{ uri: image }} style={styles.avatarImage} />
          ) : (
            <Ionicons name="person" size={60} color="#3b82f6" />
          )}
        </View>

        <TouchableOpacity style={styles.changePhoto} onPress={pickImage}>
          <Ionicons name="camera-outline" size={18} color="#22c55e" />
          <Text style={styles.changePhotoText}>Alterar foto</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Nome</Text>

        <TextInput
          value={name}
          onChangeText={setName}
          style={styles.input}
          placeholder="Seu nome"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Email</Text>

        <TextInput
          value={email}
          editable={false}
          style={[styles.input, styles.disabledInput]}
          placeholder="Seu email"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.helperText}>
          O email não pode ser alterado por aqui.
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.button, loading && { backgroundColor: "#9ca3af" }]}
        onPress={handleSave}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <>
            <Ionicons name="save-outline" size={20} color="#fff" />
            <Text style={styles.buttonText}>Salvar alterações</Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    paddingTop: 70,
    paddingHorizontal: 20,
  },

  backButton: {
    marginBottom: 15,
  },

  title: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 20,
  },

  avatarContainer: {
    alignItems: "center",
    marginBottom: 25,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#22c55e",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
    marginBottom: 10,
    overflow: "hidden",
  },

  avatarImage: {
    width: "100%",
    height: "100%",
  },

  changePhoto: {
    marginTop: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  changePhotoText: {
    color: "#22c55e",
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 20,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  label: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 6,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: "#0f172a",
  },

  disabledInput: {
    color: "#64748b",
    backgroundColor: "#e5e7eb",
  },

  helperText: {
    marginTop: 8,
    color: "#94a3b8",
    fontSize: 13,
  },

  button: {
    backgroundColor: "#22c55e",
    padding: 18,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 40,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});