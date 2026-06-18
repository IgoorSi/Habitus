import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState("");

  const handleSend = () => {
    if (!email.trim()) {
      setError("Digite seu email");
      return;
    }

    // validação simples de email
    const emailValid = /\S+@\S+\.\S+/.test(email);

    if (!emailValid) {
      setError("Email inválido");
      return;
    }

    setError("");
    setShowPopup(true);
  };

  return (
    <>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* VOLTAR */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push("/")}
        >
          <Ionicons
            name="arrow-back-outline"
            size={34}
            color="#0f172a"
          />
        </TouchableOpacity>

        {/* LOGO */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoLetter}>H</Text>
          </View>

          <Text style={styles.logoText}>HABITUS</Text>

          <Text style={styles.subtitle}>
            BUILD YOUR STREAK
          </Text>
        </View>

        {/* TÍTULO */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            Esqueceu a senha?
          </Text>

          <Text style={styles.description}>
            Informe seu email e enviaremos um link
            para redefinir sua senha.
          </Text>
        </View>

        {/* INPUT */}
        <View
          style={[
            styles.inputContainer,
            error && { borderColor: "#ef4444" },
          ]}
        >
          <Ionicons
            name="mail-outline"
            size={22}
            color="#22c55e"
          />

          <TextInput
            placeholder="Email"
            placeholderTextColor="#9ca3af"
            style={styles.input}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setError("");
            }}
          />
        </View>

        {/* ERRO */}
        {error !== "" && (
          <Text style={styles.errorText}>
            {error}
          </Text>
        )}

        {/* BOTÃO */}
        <TouchableOpacity
          style={[
            styles.sendButton,
            !email && styles.disabledButton,
          ]}
          onPress={handleSend}
          activeOpacity={email ? 0.7 : 1}
        >
          <Text style={styles.sendButtonText}>
            Enviar link de redefinição
          </Text>
        </TouchableOpacity>

        {/* DIVISOR */}
        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>ou</Text>
          <View style={styles.line} />
        </View>

        {/* VOLTAR LOGIN */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push("/")}
        >
          <Text style={styles.loginText}>
            Voltar para o login
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* MODAL */}
      <Modal
        visible={showPopup}
        transparent
        animationType="fade"
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setShowPopup(false)}
        >
          <View style={styles.popup}>
            <View style={styles.iconContainer}>
              <Ionicons
                name="mail-open-outline"
                size={36}
                color="#22c55e"
              />
            </View>

            <Text style={styles.infoTitle}>
              Verifique sua caixa de entrada
            </Text>

            <Text style={styles.infoDescription}>
              O link de redefinição pode levar alguns
              minutos para chegar.
            </Text>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowPopup(false)}
            >
              <Text style={styles.closeText}>
                Ok, entendi
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
    paddingTop: 100,
    paddingBottom: 60,
    backgroundColor: "#f8fafc",
  },

  backButton: {
    position: "absolute",
    top: 60,
    left: 30,
    zIndex: 10,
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
  },

  logoText: {
    fontSize: 36,
    letterSpacing: 8,
    color: "#0f172a",
    fontWeight: "300",
  },

  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#94a3b8",
    letterSpacing: 2,
  },

  titleContainer: {
    marginBottom: 35,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0f172a",
    textAlign: "center",
    marginBottom: 14,
  },

  description: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 24,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 20,
    paddingHorizontal: 20,
    height: 60,
    marginBottom: 8,
  },

  input: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
  },

  errorText: {
    color: "#ef4444",
    marginBottom: 10,
    marginLeft: 5,
  },

  sendButton: {
    backgroundColor: "#22c55e",
    height: 60,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  disabledButton: {
    backgroundColor: "#9ca3af",
  },

  sendButtonText: {
    color: "#fff",
    fontSize: 18,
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
    fontSize: 16,
  },

  loginButton: {
    borderWidth: 2,
    borderColor: "#22c55e",
    height: 60,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  loginText: {
    color: "#22c55e",
    fontSize: 18,
    fontWeight: "bold",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  popup: {
    backgroundColor: "#f0fdf4",
    borderRadius: 25,
    padding: 25,
    alignItems: "center",
    width: "100%",
  },

  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: "#dcfce7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  infoTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 8,
    textAlign: "center",
  },

  infoDescription: {
    fontSize: 15,
    color: "#64748b",
    textAlign: "center",
    marginBottom: 20,
  },

  closeButton: {
    backgroundColor: "#22c55e",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 15,
  },

  closeText: {
    color: "#fff",
    fontWeight: "bold",
  },
});