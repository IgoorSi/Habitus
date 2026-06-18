import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";

import { auth, db } from "../../firebaseConfig";

import { collection, onSnapshot } from "firebase/firestore";

type HistoryGoal = {
  id: string;
  title: string;
  icon: string;
  done: boolean;
};

export default function History() {
  const [filter, setFilter] = useState("all");
  const [selectedDate, setSelectedDate] = useState("");
  const [showCalendar, setShowCalendar] = useState(false);

  const [dates, setDates] = useState<string[]>([]);
  const [habits, setHabits] = useState<HistoryGoal[]>([]);
  const [loading, setLoading] = useState(true);

  const user = auth.currentUser;

  useEffect(() => {
    if (!user) return;

    const historyRef = collection(db, "users", user.uid, "history");

    const unsubscribe = onSnapshot(
      historyRef,
      (snapshot) => {
        const firebaseDates = snapshot.docs
          .map((docItem) => docItem.id)
          .sort()
          .reverse();

        setDates(firebaseDates);

        if (firebaseDates.length > 0 && !selectedDate) {
          setSelectedDate(firebaseDates[0]);
        }

        setLoading(false);
      },
      (error) => {
        console.log(error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (!user || !selectedDate) return;

    const goalsRef = collection(
      db,
      "users",
      user.uid,
      "history",
      selectedDate,
      "goals"
    );

    const unsubscribe = onSnapshot(
      goalsRef,
      (snapshot) => {
        const firebaseHabits = snapshot.docs.map((docItem) => ({
          id: docItem.id,
          title: docItem.data().title,
          icon: docItem.data().icon,
          done: docItem.data().done,
        }));

        setHabits(firebaseHabits);
      },
      (error) => {
        console.log(error);
      }
    );

    return () => unsubscribe();
  }, [user, selectedDate]);

  const filteredHabits = habits.filter((habit) => {
    if (filter === "done") return habit.done;
    if (filter === "failed") return !habit.done;
    return true;
  });

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#22c55e" />

        <Text style={styles.loadingText}>Carregando histórico...</Text>
      </View>
    );
  }

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Histórico</Text>

          <TouchableOpacity
            onPress={() => setShowCalendar(true)}
            style={styles.calendarButton}
          >
            <Ionicons name="calendar-outline" size={26} color="#0f172a" />
          </TouchableOpacity>
        </View>

        <View style={styles.tabs}>
          {["all", "done", "failed"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.tab, filter === item && styles.activeTab]}
              onPress={() => setFilter(item)}
            >
              <Text
                style={[
                  styles.tabText,
                  filter === item && styles.activeText,
                ]}
              >
                {item === "all"
                  ? "Todos"
                  : item === "done"
                  ? "Concluídos"
                  : "Falhados"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.today}>
          {selectedDate || "Nenhuma data encontrada"}
        </Text>

        <View style={styles.card}>
          {filteredHabits.map((habit) => (
            <View key={habit.id} style={styles.item}>
              <View style={styles.left}>
                <View style={[styles.iconBox, habit.done && styles.iconDone]}>
                  <Ionicons
                    name={habit.done ? "checkmark" : "close-outline"}
                    size={18}
                    color={habit.done ? "#fff" : "#ef4444"}
                  />
                </View>

                <Text style={styles.habit}>{habit.title}</Text>
              </View>

              <Text
                style={{
                  color: habit.done ? "#22c55e" : "#ef4444",
                  fontWeight: "bold",
                }}
              >
                {habit.done ? "Concluído" : "Não concluído"}
              </Text>
            </View>
          ))}

          {filteredHabits.length === 0 && (
            <Text style={styles.empty}>Nenhum hábito encontrado</Text>
          )}
        </View>
      </ScrollView>

      <Modal visible={showCalendar} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Selecionar data</Text>

            <ScrollView>
              {dates.map((date) => (
                <TouchableOpacity
                  key={date}
                  style={[
                    styles.dateItem,
                    selectedDate === date && styles.activeDateItem,
                  ]}
                  onPress={() => {
                    setSelectedDate(date);
                    setShowCalendar(false);
                  }}
                >
                  <Text
                    style={[
                      styles.dateText,
                      selectedDate === date && styles.activeDateText,
                    ]}
                  >
                    {date}
                  </Text>
                </TouchableOpacity>
              ))}

              {dates.length === 0 && (
                <Text style={styles.empty}>Nenhum histórico encontrado</Text>
              )}
            </ScrollView>

            <TouchableOpacity
              onPress={() => setShowCalendar(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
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

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#0f172a",
  },

  calendarButton: {
    padding: 10,
    backgroundColor: "#e5e7eb",
    borderRadius: 12,
  },

  tabs: {
    flexDirection: "row",
    backgroundColor: "#e5e7eb",
    borderRadius: 20,
    padding: 5,
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 16,
    alignItems: "center",
  },

  activeTab: {
    backgroundColor: "#22c55e",
  },

  tabText: {
    color: "#6b7280",
    fontWeight: "600",
  },

  activeText: {
    color: "#fff",
  },

  today: {
    color: "#22c55e",
    fontWeight: "bold",
    marginBottom: 15,
    fontSize: 16,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: 20,
    elevation: 3,
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  iconBox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#ef4444",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  iconDone: {
    backgroundColor: "#22c55e",
    borderColor: "#22c55e",
  },

  habit: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1e293b",
    flex: 1,
  },

  empty: {
    textAlign: "center",
    marginTop: 20,
    color: "#94a3b8",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
  },

  modalContent: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 20,
    padding: 20,
    maxHeight: "70%",
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#0f172a",
  },

  dateItem: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },

  activeDateItem: {
    backgroundColor: "#22c55e",
  },

  dateText: {
    fontSize: 16,
    color: "#334155",
  },

  activeDateText: {
    color: "#fff",
    fontWeight: "bold",
  },

  closeButton: {
    marginTop: 10,
    alignItems: "center",
  },

  closeText: {
    color: "#ef4444",
    fontWeight: "bold",
  },
});