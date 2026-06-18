import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";


import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";

import { auth, db } from "../../firebaseConfig";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";

type Goal = {
  id: string;
  title: string;
  icon: string;
  completed: boolean;
};

export default function Progress() {
  const [firstName, setFirstName] = useState("");
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);

  const [isEditing, setIsEditing] = useState(false);
  const [newGoal, setNewGoal] = useState("");

  const user = auth.currentUser;
  async function checkNewDay() {
  try {
    if (!user) return;

    const userRef = doc(db, "users", user.uid);

    const userSnap = await getDoc(userRef);

    const today = new Date().toISOString().split("T")[0];

    const lastAccess =
      userSnap.data()?.lastAccessDate || today;

    if (lastAccess === today) {
      return;
    }

    const goalsRef = collection(
      db,
      "users",
      user.uid,
      "goals"
    );

    const goalsSnapshot = await getDocs(goalsRef);

    for (const goalDoc of goalsSnapshot.docs) {
      await updateDoc(goalDoc.ref, {
        completed: false,
      });
    }

    await updateDoc(userRef, {
      lastAccessDate: today,
    });

    await loadGoals();

    Alert.alert(
      "Novo dia!",
      "Suas metas foram reiniciadas."
    );
  } catch (error) {
    console.log(error);
  }
}

useEffect(() => {
  if (!user) {
  setFirstName("usuário");
  return;
}
  const userRef = doc(db, "users", user.uid);

  const unsubscribe = onSnapshot(userRef, (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.data();

      const fullName =
        data.name || user.displayName || "usuário";

      setFirstName(fullName.split(" ")[0]);
    } else {
      setFirstName("usuário");
    }
  });

  return unsubscribe;
}, []);

useEffect(() => {
  async function initialize() {
    await checkNewDay();
    await loadGoals();
  }

  initialize();
}, []);

  async function loadGoals() {
    try {
      if (!user) return;

      const goalsRef = collection(db, "users", user.uid, "goals");
      const q = query(goalsRef, orderBy("createdAt", "asc"));
      const snapshot = await getDocs(q);

      const firebaseGoals = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        title: docItem.data().title,
        icon: docItem.data().icon,
        completed: docItem.data().completed,
      }));

      if (firebaseGoals.length === 0) {
        await createDefaultGoals();
        return;
      }

      setGoals(firebaseGoals);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível carregar as metas");
    } finally {
      setLoading(false);
    }
  }

  async function createDefaultGoals() {
    try {
      if (!user) return;

      const defaultGoals = [
        { title: "Beber 2L de água", icon: "water-outline" },
        { title: "Treinar 30 minutos", icon: "barbell-outline" },
        { title: "Ler 20 páginas", icon: "book-outline" },
        { title: "Dormir 8 horas", icon: "moon-outline" },
        { title: "Comer frutas", icon: "nutrition-outline" },
      ];

      const goalsRef = collection(db, "users", user.uid, "goals");

      for (const goal of defaultGoals) {
        await addDoc(goalsRef, {
          title: goal.title,
          icon: goal.icon,
          completed: false,
          createdAt: serverTimestamp(),
        });
      }

      await loadGoals();
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível criar metas padrão");
    }
  }

  async function toggleGoal(index: number) {
    try {
      const goal = goals[index];
      const newStatus = !goal.completed;

      const updatedGoals = [...goals];
      updatedGoals[index].completed = newStatus;
      setGoals(updatedGoals);

      if (!user) return;

      await updateDoc(doc(db, "users", user.uid, "goals", goal.id), {
        completed: newStatus,
      });

      const today = new Date().toISOString().split("T")[0];

      if (newStatus === true) {
  const completedGoals =
    updatedGoals.filter((g) => g.completed).length;

  let achievement = "";

  if (completedGoals === 1)
    achievement = "Primeiro passo";
  else if (completedGoals === 3)
    achievement = "Foco inicial";
  else if (completedGoals === 5)
    achievement = "Consistente";
  else if (completedGoals === 10)
    achievement = "Disciplina";
  else if (completedGoals === 20)
    achievement = "Mentalidade forte";

if (achievement) {
  await setDoc(
    doc(
      db,
      "users",
      user.uid,
      "achievements",
      achievement
    ),
    {
      title: achievement,
      unlocked: true,
      unlockedAt: serverTimestamp(),
    },
    { merge: true }
  );

  const userDoc = await getDoc(
    doc(db, "users", user.uid)
  );

  const notificationsEnabled =
    userDoc.data()?.achievementsNotifications ?? true;

  // Só mostra popup se estiver ativado
  if (notificationsEnabled) {
    Alert.alert(
      "🏆 Conquista desbloqueada!",
      achievement
    );

    const notificationQuery = query(
      collection(db, "users", user.uid, "notifications"),
      where("message", "==", achievement)
    );

    const existing = await getDocs(notificationQuery);

    if (existing.empty) {
      await addDoc(
        collection(db, "users", user.uid, "notifications"),
        {
          title: "🏆 Conquista desbloqueada!",
          message: achievement,
          read: false,
          createdAt: serverTimestamp(),
        }
      );
    }
  }
}
}

      await setDoc(
        doc(db, "users", user.uid, "history", today),
        {
          date: today,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      await setDoc(
        doc(db, "users", user.uid, "history", today, "goals", goal.id),
        {
          title: goal.title,
          icon: goal.icon,
          done: newStatus,
          updatedAt: serverTimestamp(),
        }
      );
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível atualizar a meta");
    }
  }

  async function addGoal() {
    try {
      if (!newGoal.trim()) return;
      if (!user) return;

      const goalsRef = collection(db, "users", user.uid, "goals");

      const docRef = await addDoc(goalsRef, {
        title: newGoal.trim(),
        icon: "checkmark-circle-outline",
        completed: false,
        createdAt: serverTimestamp(),
      });

      setGoals([
        ...goals,
        {
          id: docRef.id,
          title: newGoal.trim(),
          icon: "checkmark-circle-outline",
          completed: false,
        },
      ]);

      setNewGoal("");
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível adicionar a meta");
    }
  }

  async function removeGoal(index: number) {
    try {
      const goal = goals[index];

      const updatedGoals = goals.filter((_, i) => i !== index);
      setGoals(updatedGoals);

      if (!user) return;

      await deleteDoc(doc(db, "users", user.uid, "goals", goal.id));
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível remover a meta");
    }
  }

  const completedCount = goals.filter((goal) => goal.completed).length;
  const totalGoals = goals.length;

  const progressPercentage =
    totalGoals === 0 ? 0 : Math.round((completedCount / totalGoals) * 100);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#22c55e" />
        <Text style={styles.loadingText}>Carregando metas...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 140 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.greeting}>Olá, {firstName} 👋</Text>

      <Text style={styles.subtitle}>Vamos manter sua sequência hoje!</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.sectionTitle}>Conclusão de hábitos</Text>
          <Text style={styles.percent}>{progressPercentage}%</Text>
        </View>

        <View style={styles.progressBar}>
          <View style={[styles.fill, { width: `${progressPercentage}%` }]} />
        </View>

        <Text style={styles.gray}>
          {completedCount} de {totalGoals} hábitos concluídos
        </Text>
      </View>

      <View style={styles.goalsHeader}>
        <Text style={styles.goalsTitle}>Metas de hoje</Text>

        <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
          <Text style={styles.editText}>
            {isEditing ? "Concluir" : "Editar"}
          </Text>
        </TouchableOpacity>
      </View>

      {isEditing && (
        <View style={styles.addContainer}>
          <TextInput
            placeholder="Nova meta..."
            value={newGoal}
            onChangeText={setNewGoal}
            style={styles.input}
          />

          <TouchableOpacity onPress={addGoal}>
            <Ionicons name="add-circle" size={36} color="#22c55e" />
          </TouchableOpacity>
        </View>
      )}

      {goals.map((goal, index) => (
        <View key={goal.id} style={styles.goalCard}>
          <View style={styles.goalLeft}>
            <View style={styles.iconBox}>
              <Ionicons name={goal.icon as any} size={24} color="#22c55e" />
            </View>

            <Text
              style={[
                styles.goalText,
                goal.completed && styles.completedGoalText,
              ]}
            >
              {goal.title}
            </Text>
          </View>

          <View style={{ flexDirection: "row", gap: 10 }}>
            {isEditing && (
              <TouchableOpacity onPress={() => removeGoal(index)}>
                <Ionicons name="trash-outline" size={24} color="#ef4444" />
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={[
                styles.circleButton,
                goal.completed && styles.completedButton,
              ]}
              onPress={() => toggleGoal(index)}
            >
              {goal.completed && (
                <Ionicons name="checkmark" size={18} color="#fff" />
              )}
            </TouchableOpacity>
          </View>
        </View>
      ))}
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

  greeting: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 16,
    color: "#64748b",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: 25,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#0f172a",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  percent: {
    color: "#22c55e",
    fontSize: 24,
    fontWeight: "bold",
  },

  progressBar: {
    height: 12,
    backgroundColor: "#e5e7eb",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 10,
  },

  fill: {
    height: "100%",
    backgroundColor: "#22c55e",
    borderRadius: 20,
  },

  gray: {
    color: "#6b7280",
    fontSize: 15,
  },

  goalsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 18,
  },

  goalsTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0f172a",
  },

  editText: {
    color: "#22c55e",
    fontSize: 18,
    fontWeight: "600",
  },

  addContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 10,
    marginBottom: 20,
  },

  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 10,
  },

  goalCard: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },

  goalLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#f0fdf4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  goalText: {
    fontSize: 20,
    color: "#1e293b",
    fontWeight: "500",
  },

  completedGoalText: {
    textDecorationLine: "line-through",
    color: "#94a3b8",
  },

  circleButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#22c55e",
    justifyContent: "center",
    alignItems: "center",
  },

  completedButton: {
    backgroundColor: "#22c55e",
  },
});