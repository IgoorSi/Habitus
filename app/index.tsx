import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function Index() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert("Atenção", "Preencha email e senha");
      return;
    }

    try {
      setLoading(true);

      await signInWithEmailAndPassword(auth, email.trim(), password);

      router.replace("/(tabs)/progress");
    } catch (error: any) {
      console.log(error);

      if (error.code === "auth/invalid-email") {
        Alert.alert("Erro", "Email inválido");
      } else if (error.code === "auth/user-not-found") {
        Alert.alert("Erro", "Usuário não encontrado");
      } else if (error.code === "auth/wrong-password") {
        Alert.alert("Erro", "Senha incorreta");
      } else if (error.code === "auth/invalid-credential") {
        Alert.alert("Erro", "Email ou senha incorretos");
      } else {
        Alert.alert("Erro", "Não foi possível entrar");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoLetter}>H</Text>
        </View>

        <Text style={styles.logoText}>HABITUS</Text>

        <Text style={styles.subtitle}>BUILD YOUR STREAK</Text>
      </View>

      <View style={styles.titleContainer}>
        <Text style={styles.title}>Bem-vindo de volta</Text>

        <Text style={styles.description}>Entre para continuar sua jornada</Text>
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

      <TouchableOpacity onPress={() => router.push("/forgot-password")}>
        <Text style={styles.forgotPassword}>Esqueceu a senha?</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.loginButton, loading && { backgroundColor: "#9ca3af" }]}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.loginButtonText}>Entrar</Text>
        )}
      </TouchableOpacity>

      <View style={styles.dividerContainer}>
        <View style={styles.line} />

        <Text style={styles.orText}>ou</Text>

        <View style={styles.line} />
      </View>

      <TouchableOpacity
        style={styles.registerButton}
        onPress={() => router.push("/register")}
      >
        <Text style={styles.registerButtonText}>Criar conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    paddingHorizontal: 30,
    justifyContent: "center",
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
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
    fontWeight: "300",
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
    fontSize: 36,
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
    marginBottom: 20,
  },

  input: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    color: "#0f172a",
  },

  forgotPassword: {
    textAlign: "right",
    color: "#22c55e",
    fontSize: 16,
    marginBottom: 30,
  },

  loginButton: {
    backgroundColor: "#22c55e",
    height: 65,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  loginButtonText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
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

  registerButton: {
    borderWidth: 2,
    borderColor: "#22c55e",
    height: 65,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  registerButtonText: {
    color: "#22c55e",
    fontSize: 22,
    fontWeight: "bold",
  },
});