import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";

import { auth, db } from "../firebaseConfig";

export default function Achievements() {
  const [loading, setLoading] = useState(true);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);

  const user = auth.currentUser;

  useEffect(() => {
    loadAchievements();
  }, []);

  async function loadAchievements() {
    try {
      if (!user) return;

      const achievementsRef = collection(
        db,
        "users",
        user.uid,
        "achievements"
      );

      const snapshot = await getDocs(achievementsRef);

      const unlocked = snapshot.docs.map(
        (doc) => doc.id
      );

      setUnlockedAchievements(unlocked);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  const achievements = [
    {
      title: "Primeiro passo",
      description: "Complete sua primeira meta",
      icon: "rocket-outline",
      color: "#22c55e",
      unlocked: unlockedAchievements.includes("Primeiro passo"),
    },
    {
      title: "Foco inicial",
      description: "Complete 3 metas",
      icon: "flash-outline",
      color: "#3b82f6",
      unlocked: unlockedAchievements.includes("Foco inicial"),
    },
    {
      title: "Consistente",
      description: "Complete 5 metas",
      icon: "checkmark-done-outline",
      color: "#f59e0b",
      unlocked: unlockedAchievements.includes("Consistente"),
    },
    {
      title: "Disciplina",
      description: "Complete 10 metas",
      icon: "trophy-outline",
      color: "#8b5cf6",
      unlocked: unlockedAchievements.includes("Disciplina"),
    },
    {
      title: "Mentalidade forte",
      description: "Complete 20 metas",
      icon: "medal-outline",
      color: "#ef4444",
      unlocked: unlockedAchievements.includes("Mentalidade forte"),
    },
  ];

  const unlockedCount = achievements.filter(
    (item) => item.unlocked
  ).length;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#22c55e" />
        <Text style={styles.loadingText}>
          Carregando conquistas...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 80 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Conquistas</Text>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryNumber}>
          {unlockedCount}
        </Text>

        <Text style={styles.summaryText}>
          conquistas desbloqueadas
        </Text>
      </View>

      <View style={styles.card}>
        {achievements.map((item, index) => (
          <View key={index} style={styles.item}>
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor: item.unlocked
                    ? item.color + "20"
                    : "#e5e7eb",
                },
              ]}
            >
              <Ionicons
                name={
                  item.unlocked
                    ? (item.icon as any)
                    : "lock-closed-outline"
                }
                size={26}
                color={
                  item.unlocked
                    ? item.color
                    : "#9ca3af"
                }
              />
            </View>

            <View style={styles.textArea}>
              <Text
                style={[
                  styles.itemTitle,
                  !item.unlocked && {
                    color: "#9ca3af",
                  },
                ]}
              >
                {item.title}
              </Text>

              <Text
                style={[
                  styles.itemDesc,
                  !item.unlocked && {
                    color: "#9ca3af",
                  },
                ]}
              >
                {item.description}
              </Text>
            </View>

            {item.unlocked && (
              <Ionicons
                name="checkmark-circle"
                size={24}
                color="#22c55e"
              />
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 12,
    color: "#64748b",
    fontSize: 16,
  },

  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    paddingTop: 70,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 20,
  },

  summaryCard: {
    backgroundColor: "#f0fdf4",
    borderRadius: 24,
    padding: 25,
    alignItems: "center",
    marginBottom: 20,
  },

  summaryNumber: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#22c55e",
  },

  summaryText: {
    fontSize: 16,
    color: "#64748b",
    marginTop: 4,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  textArea: {
    flex: 1,
  },

  itemTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0f172a",
  },

  itemDesc: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 2,
  },
});