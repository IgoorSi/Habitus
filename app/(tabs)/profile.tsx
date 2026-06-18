import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { signOut } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";

import { auth, db } from "../../firebaseConfig";

export default function Profile() {
  const user = auth.currentUser;

  const [displayName, setDisplayName] = useState("Usuário");
  const [email, setEmail] = useState("email não encontrado");
  const [photoURL, setPhotoURL] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    setEmail(user.email || "email não encontrado");

    const userRef = doc(db, "users", user.uid);

    const unsubscribe = onSnapshot(userRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();

        setDisplayName(data.name || user.displayName || "Usuário");
        setEmail(data.email || user.email || "email não encontrado");
        setPhotoURL(data.photoURL || user.photoURL || null);
      }
    });

    return () => unsubscribe();
  }, [user]);

  async function handleLogout() {
    try {
      await signOut(auth);
      router.replace("/");
    } catch (error) {
      Alert.alert("Erro", "Não foi possível sair da conta");
    }
  }

  const menuItems = [
    {
      title: "Editar perfil",
      icon: "create-outline",
      screen: "/edit-profile",
    },
    {
      title: "Conquistas",
      icon: "trophy-outline",
      screen: "/achievements",
    },
    {
      title: "Notificações",
      icon: "notifications-outline",
      screen: "/notifications",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Perfil</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          {photoURL ? (
            <Image source={{ uri: photoURL }} style={styles.avatarImage} />
          ) : (
            <Ionicons name="person" size={60} color="#3b82f6" />
          )}
        </View>

        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.email}>{email}</Text>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.number}>12</Text>
            <Text style={styles.label}>Sequência</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.number}>28</Text>
            <Text style={styles.label}>Recorde</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.number}>23</Text>
            <Text style={styles.label}>Conquistas</Text>
          </View>
        </View>
      </View>

      {menuItems.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.menu}
          activeOpacity={0.7}
          onPress={() => router.push(item.screen as any)}
        >
          <View style={styles.menuLeft}>
            <Ionicons
              name={item.icon as any}
              size={22}
              color="#22c55e"
              style={{ marginRight: 12 }}
            />

            <Text style={styles.menuText}>{item.title}</Text>
          </View>

          <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.logout} onPress={handleLogout}>
        <Ionicons
          name="log-out-outline"
          size={20}
          color="#ef4444"
          style={{ marginRight: 10 }}
        />

        <Text style={styles.logoutText}>Sair da conta</Text>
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

  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 20,
  },

  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 30,
    padding: 25,
    alignItems: "center",
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#22c55e",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "#f1f5f9",
    overflow: "hidden",
  },

  avatarImage: {
    width: "100%",
    height: "100%",
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0f172a",
    textAlign: "center",
  },

  email: {
    color: "#6b7280",
    marginBottom: 25,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },

  stat: {
    alignItems: "center",
  },

  number: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0f172a",
  },

  label: {
    color: "#6b7280",
    marginTop: 4,
  },

  menu: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },

  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  menuText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e293b",
  },

  logout: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginTop: 15,
    marginBottom: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },

  logoutText: {
    color: "#ef4444",
    fontSize: 16,
    fontWeight: "bold",
  },
});