import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";

import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";

import { auth, db } from "../firebaseConfig";

export default function Register() {
  const [accepted, setAccepted] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!accepted) return;

    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Atenção", "Preencha todos os campos");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Atenção", "As senhas não coincidem");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Atenção", "A senha precisa ter pelo menos 6 caracteres");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const user = userCredential.user;

      await updateProfile(user, {
        displayName: name.trim(),
      });

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: name.trim(),
        email: email.trim(),
        createdAt: serverTimestamp(),
        lastAccessDate: new Date()
  .toISOString()
  .split("T")[0],
      });

      Alert.alert("Sucesso", "Conta criada com sucesso!");

      router.push("/");
    } catch (error: any) {
      console.log(error);

      if (error.code === "auth/email-already-in-use") {
        Alert.alert("Erro", "Este email já está em uso");
      } else if (error.code === "auth/invalid-email") {
        Alert.alert("Erro", "Email inválido");
      } else {
        Alert.alert("Erro", "Não foi possível criar a conta");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/")}>
        <Ionicons name="arrow-back-outline" size={34} color="#0f172a" />
      </TouchableOpacity>

      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoLetter}>H</Text>
        </View>

        <Text style={styles.logoText}>HABITUS</Text>
        <Text style={styles.subtitle}>BUILD YOUR STREAK</Text>
      </View>

      <View style={styles.titleContainer}>
        <Text style={styles.title}>Criar conta</Text>
        <Text style={styles.description}>
          Preencha os dados para começar sua jornada
        </Text>
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="person-outline" size={22} color="#22c55e" />
        <TextInput
          placeholder="Nome completo"
          placeholderTextColor="#9ca3af"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="mail-outline" size={22} color="#22c55e" />
        <TextInput
          placeholder="Email"
          placeholderTextColor="#9ca3af"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed-outline" size={22} color="#22c55e" />

        <TextInput
          placeholder="Senha"
          placeholderTextColor="#9ca3af"
          secureTextEntry={!showPassword}
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#9ca3af"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed-outline" size={22} color="#22c55e" />

        <TextInput
          placeholder="Confirmar senha"
          placeholderTextColor="#9ca3af"
          secureTextEntry={!showConfirmPassword}
          style={styles.input}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity
          onPress={() => setShowConfirmPassword(!showConfirmPassword)}
        >
          <Ionicons
            name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#9ca3af"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.termsContainer}>
        <TouchableOpacity
          style={[
            styles.checkbox,
            accepted && { backgroundColor: "#22c55e" },
          ]}
          onPress={() => setAccepted(!accepted)}
        >
          {accepted && <Ionicons name="checkmark" size={18} color="#fff" />}
        </TouchableOpacity>

        <Text style={styles.termsText}>
          Eu concordo com os{" "}
          <Text style={styles.greenText} onPress={() => router.push("/terms")}>
            Termos de Uso
          </Text>{" "}
          e{" "}
          <Text style={styles.greenText} onPress={() => router.push("/privacy")}>
            Política de Privacidade
          </Text>
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.registerButton,
          (!accepted || loading) && { backgroundColor: "#9ca3af" },
        ]}
        disabled={!accepted || loading}
        onPress={handleRegister}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.registerButtonText}>Criar conta</Text>
        )}
      </TouchableOpacity>

      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>ou</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={() => router.push("/")}>
        <Text style={styles.loginText}>Já tenho uma conta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },

  content: {
    paddingHorizontal: 30,
    paddingTop: 100,
    paddingBottom: 50,
  },

  backButton: {
    position: "absolute",
    top: 60,
    left: 30,
    zIndex: 10,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 35,
  },

  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 6,
    borderColor: "#22c55e",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  logoLetter: {
    fontSize: 42,
    color: "#22c55e",
  },

  logoText: {
    fontSize: 40,
    letterSpacing: 10,
    color: "#0f172a",
    fontWeight: "300",
  },

  subtitle: {
    marginTop: 10,
    fontSize: 14,
    color: "#94a3b8",
    letterSpacing: 2,
  },

  titleContainer: {
    marginBottom: 30,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#0f172a",
    textAlign: "center",
    marginBottom: 10,
  },

  description: {
    fontSize: 18,
    color: "#64748b",
    textAlign: "center",
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 20,
    paddingHorizontal: 20,
    height: 65,
    marginBottom: 18,
  },

  input: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
  },

  termsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },

  checkbox: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderColor: "#22c55e",
    borderRadius: 6,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  termsText: {
    flex: 1,
    color: "#6b7280",
    fontSize: 15,
  },

  greenText: {
    color: "#22c55e",
  },

  registerButton: {
    backgroundColor: "#22c55e",
    height: 65,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  registerButtonText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#d1d5db",
  },

  orText: {
    marginHorizontal: 15,
    color: "#9ca3af",
    fontSize: 18,
  },

  loginButton: {
    borderWidth: 2,
    borderColor: "#22c55e",
    height: 65,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  loginText: {
    color: "#22c55e",
    fontSize: 22,
    fontWeight: "bold",
  },
});