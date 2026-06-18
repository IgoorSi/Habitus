import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

import { auth, db } from "../firebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function Notifications() {
  const [dailyReminder, setDailyReminder] = useState(true);
  const [goalUpdates, setGoalUpdates] = useState(true);
  const [appNews, setAppNews] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      const user = auth.currentUser;

      if (!user) return;

      const snap = await getDoc(
        doc(db, "users", user.uid)
      );

      if (snap.exists()) {
        const data = snap.data();

        setGoalUpdates(
          data.achievementsNotifications ?? true
        );

        setDailyReminder(
          data.dailyReminder ?? true
        );

        setAppNews(
          data.appNews ?? false
        );
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Notificações</Text>

      <View style={styles.card}>
        {/* Lembrete diário */}
        <View style={styles.item}>
          <View style={styles.left}>
            <Ionicons name="alarm-outline" size={22} color="#22c55e" />
            <Text style={styles.text}>Lembrete diário</Text>
          </View>

          <Switch
            value={dailyReminder}
            onValueChange={async (value) => {
              setDailyReminder(value);

              const user = auth.currentUser;
              if (!user) return;

              await updateDoc(
                doc(db, "users", user.uid),
                {
                  dailyReminder: value,
                }
              );
            }}
          />
        </View>

        {/* Conquistas */}
        <View style={styles.item}>
          <View style={styles.left}>
            <Ionicons name="trophy-outline" size={22} color="#22c55e" />
            <Text style={styles.text}>Conquistas</Text>
          </View>

          <Switch
            value={goalUpdates}
            onValueChange={async (value) => {
              setGoalUpdates(value);

              const user = auth.currentUser;
              if (!user) return;

              await updateDoc(
                doc(db, "users", user.uid),
                {
                  achievementsNotifications: value,
                }
              );
            }}
          />
        </View>

        {/* Novidades do app */}
        <View style={styles.item}>
          <View style={styles.left}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color="#22c55e"
            />
            <Text style={styles.text}>Novidades do app</Text>
          </View>

          <Switch
            value={appNews}
            onValueChange={async (value) => {
              setAppNews(value);

              const user = auth.currentUser;
              if (!user) return;

              await updateDoc(
                doc(db, "users", user.uid),
                {
                  appNews: value,
                }
              );
            }}
          />
        </View>
      </View>

      <View style={styles.infoBox}>
        <Ionicons
          name="information-circle-outline"
          size={20}
          color="#64748b"
        />
        <Text style={styles.infoText}>
          Você pode ativar ou desativar as notificações a qualquer momento.
        </Text>
      </View>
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
    fontSize: 38,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 15,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  text: {
    fontSize: 16,
    color: "#0f172a",
    fontWeight: "500",
  },

  infoBox: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
  },

  infoText: {
    color: "#64748b",
    fontSize: 13,
    flex: 1,
  },
});