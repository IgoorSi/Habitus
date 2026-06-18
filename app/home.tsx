import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import { router } from "expo-router";

import { useEffect, useState } from "react";

import { auth } from "../firebaseConfig";

export default function Home() {

  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    const user = auth.currentUser;

    if (user?.displayName) {
      const first = user.displayName.split(" ")[0];

      setFirstName(first);
    }
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              Olá, {firstName} 👋
            </Text>

            <Text style={styles.subGreeting}>
              Vamos manter sua sequência hoje!
            </Text>
          </View>

          {/* 👉 botão de notificações */}
          <TouchableOpacity onPress={() => router.push("/notifications")}>
            <Ionicons name="notifications-outline" size={30} color="#0f172a" />
          </TouchableOpacity>
        </View>

        {/* CARD */}
        <TouchableOpacity style={styles.streakCard}>
          <View style={styles.streakLeft}>
            <View style={styles.fireIcon}>
              <Text style={{ fontSize: 24 }}>🔥</Text>
            </View>

            <View>
              <Text style={styles.streakLabel}>Sequência atual</Text>
              <Text style={styles.streakValue}>5 dias seguidos</Text>
            </View>
          </View>

          <Ionicons name="chevron-forward" size={28} color="#0f172a" />
        </TouchableOpacity>

        {/* PROGRESSO */}
        <View style={styles.progressHeader}>
          <Text style={styles.progressText}>Progresso de hoje</Text>
          <Text style={styles.progressCount}>0/5</Text>
        </View>

        <View style={styles.progressBarBackground}>
          <View style={styles.progressBarFill} />
        </View>

        {/* HEADER METAS */}
        <View style={styles.goalHeader}>
          <Text style={styles.goalTitle}>Metas de hoje</Text>

          <TouchableOpacity onPress={() => router.push("/profile")}>
            <Text style={styles.editText}>Editar</Text>
          </TouchableOpacity>
        </View>

        {/* HÁBITOS */}
        <HabitItem
          icon={<Ionicons name="water-outline" size={28} color="#22c55e" />}
          title="Beber 2L de água"
        />

        <HabitItem
          icon={
            <MaterialCommunityIcons
              name="dumbbell"
              size={26}
              color="#22c55e"
            />
          }
          title="Treinar 30 minutos"
        />

        <HabitItem
          icon={<Ionicons name="book-outline" size={28} color="#22c55e" />}
          title="Ler 20 páginas"
        />

        <HabitItem
          icon={<Ionicons name="moon-outline" size={28} color="#22c55e" />}
          title="Dormir 8 horas"
        />

        <HabitItem
          icon={
            <Ionicons
              name="nutrition-outline"
              size={28}
              color="#22c55e"
            />
          }
          title="Comer frutas"
        />

        <View style={{ height: 140 }} />
      </ScrollView>

      {/* BOTÃO FLUTUANTE */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => router.push("/progress")}
      >
        <Feather name="plus" size={36} color="#fff" />
      </TouchableOpacity>

      {/* MENU */}
      <View style={styles.bottomBar}>
        <BottomItem
          icon="home-outline"
          title="Início"
          active
          onPress={() => router.push("/home")}
        />

        <BottomItem
          icon="stats-chart-outline"
          title="Progresso"
          onPress={() => router.push("/progress")}
        />

        <BottomItem
          icon="calendar-outline"
          title="Histórico"
          onPress={() => router.push("/history")}
        />

        <BottomItem
          icon="person-outline"
          title="Perfil"
          onPress={() => router.push("/profile")}
        />
      </View>
    </View>
  );
}

/* HÁBITO */
function HabitItem({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <TouchableOpacity style={styles.habitCard}>
      <View style={styles.habitLeft}>
        <View style={styles.habitIcon}>{icon}</View>

        <Text style={styles.habitTitle}>{title}</Text>
      </View>

      <View style={styles.circle} />
    </TouchableOpacity>
  );
}

/* MENU */
function BottomItem({
  icon,
  title,
  active = false,
  onPress,
}: {
  icon: any;
  title: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity style={styles.bottomItem} onPress={onPress}>
      <Ionicons
        name={icon}
        size={30}
        color={active ? "#22c55e" : "#9ca3af"}
      />

      <Text
        style={[
          styles.bottomText,
          active && {
            color: "#22c55e",
          },
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    paddingTop: 70,
  },

  header: {
    paddingHorizontal: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  greeting: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#0f172a",
  },

  subGreeting: {
    marginTop: 10,
    fontSize: 18,
    color: "#6b7280",
  },

  streakCard: {
    marginHorizontal: 25,
    backgroundColor: "#f0fdf4",
    borderRadius: 28,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 35,
  },

  streakLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  fireIcon: {
    width: 65,
    height: 65,
    borderRadius: 32,
    backgroundColor: "#22c55e",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 18,
  },

  streakLabel: {
    fontSize: 18,
    color: "#6b7280",
  },

  streakValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0f172a",
    marginTop: 5,
  },

  progressHeader: {
    marginHorizontal: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  progressText: {
    fontSize: 18,
    color: "#6b7280",
  },

  progressCount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#6b7280",
  },

  progressBarBackground: {
    marginHorizontal: 25,
    height: 12,
    backgroundColor: "#e5e7eb",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 40,
  },

  progressBarFill: {
    width: "0%",
    height: "100%",
    backgroundColor: "#22c55e",
  },

  goalHeader: {
    marginHorizontal: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  goalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0f172a",
  },

  editText: {
    color: "#22c55e",
    fontSize: 18,
    fontWeight: "600",
  },

  habitCard: {
    backgroundColor: "#fff",
    marginHorizontal: 25,
    borderRadius: 28,
    padding: 22,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  habitLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  habitIcon: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: "#f0fdf4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 18,
  },

  habitTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#0f172a",
  },

  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: "#22c55e",
  },

  floatingButton: {
    position: "absolute",
    right: 30,
    bottom: 120,
    width: 85,
    height: 85,
    borderRadius: 42,
    backgroundColor: "#22c55e",
    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#22c55e",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 110,
    backgroundColor: "#fff",
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 10,
  },

  bottomItem: {
    alignItems: "center",
  },

  bottomText: {
    marginTop: 8,
    fontSize: 15,
    color: "#9ca3af",
  },
});