import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  TextInput,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import ExpensesNavigation from "../components/expensesNavigation";

// AllExpensesOverviewScreen displays a summary of all expenses and the user's total budget.
// It loads expenses and budget from localStorage, sorts expenses by date, and shows a progress bar.
const AllExpensesOverviewScreen = () => {
  // State for expenses and total budget
  const [expenses, setExpenses] = useState([]);
  const [totalBudget, setTotalBudget] = useState(10000); // Default budget
  const navigation = useNavigation();

  // On mount, load totalBudget from localStorage (if available)
  useEffect(() => {
    const storedBudget = localStorage.getItem("totalBudget"); // Retrieve totalBudget
    if (storedBudget) {
      setTotalBudget(parseFloat(storedBudget)); // Set totalBudget from localStorage
    }
  }, []);

  // On mount, load expenses and budget from localStorage, sort expenses by date
  useEffect(() => {
    const fetchExpensesAndBudget = () => {
      try {
        const data = localStorage.getItem("expenses");
        const storedBudget = localStorage.getItem("totalBudget");

        if (data) {
          const parsed = JSON.parse(data);

          // Sort expenses by date (most recent first)
          const sorted = parsed.sort((a, b) => {
            const [dayA, monthA] = a.date.split("-").map(Number); // Parse dd-mm
            const [dayB, monthB] = b.date.split("-").map(Number); // Parse dd-mm
            const dateA = new Date(2025, monthA - 1, dayA); // Create Date object (year is arbitrary)
            const dateB = new Date(2025, monthB - 1, dayB); // Create Date object (year is arbitrary)
            return dateB - dateA; // Sort descending
          });

          setExpenses(sorted); // Save sorted expenses to state
        }

        if (storedBudget) {
          setTotalBudget(parseFloat(storedBudget)); // Load budget from localStorage
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchExpensesAndBudget();
  }, []);

  // Whenever totalBudget changes, save it to localStorage
  useEffect(() => {
    localStorage.setItem("totalBudget", totalBudget);
  }, [totalBudget]);

  // Calculate total spent by summing all expense amounts
  const totalSpent = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Piggy image for visual feedback */}
      <Image
        source={require("../../assets/Pig/front_smile.png")}
        style={styles.piggyImage}
      />

      {/* Title and subtitle showing budget info */}
      <Text style={styles.title}>Overview</Text>
      <Text style={styles.subtitle}>
        You spent {totalSpent.toFixed(2)} kr. out of {totalBudget} kr.
      </Text>

      {/* Progress bar visualizing budget usage */}
      <View style={styles.progressBarContainer}>
        <View
          style={[
            styles.progressBar,
            { width: `${(totalSpent / totalBudget) * 100}%` }, // Allow progress to exceed 100%
          ]}
        />
      </View>
      <Text style={styles.percentageText}>
        {((totalSpent / totalBudget) * 100).toFixed(1)}% of your budget spent
      </Text>

      {/* Navigation for switching between expense screens */}
      <ExpensesNavigation activeScreen="AllExpensesOverview" />

      {/* List of all expenses, sorted by date */}
      <View style={styles.expensesListContainer}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          nestedScrollEnabled={true}
          showsVerticalScrollIndicator={true}
        >
          {expenses.map((expense, index) => (
            <View key={index} style={styles.expenseRow}>
              <Text style={styles.expenseDate}>{formatDate(expense.date)}</Text>
              <Text style={styles.expenseName}>
                {expense.store || "No Store Name"}
              </Text>
              <Text style={styles.expenseAmount}>
                {parseFloat(expense.amount).toFixed(0)},-
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
};

// Helper to format date (currently just returns dd-mm string)
const formatDate = (dateString) => {
  return dateString;
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
    alignItems: "center",
  },
  piggyImage: {
    width: 100,
    height: 100,
    alignSelf: "center",
    marginTop: 50,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  progressBarContainer: {
    width: "100%",
    height: 30, 
    backgroundColor: "#ccc",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 15,
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#4caf50",
  },
  percentageText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center", 
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 8, 
    textAlign: "center",
    width: 100, 
    marginRight: 10, 
  },
  fileInput: {
    fontSize: 12, 
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
    alignItems: "center",
    gap: 10,
  },
  categoryButton: {
    borderColor: "black",
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 6,
    marginLeft: 10,
    marginRight: 10,
    alignItems: "center",
    width: 120,
    position: "relative",
  },
  categoryButtonText: {
    fontWeight: "bold",
    color: "black",
  },
  expensesButton: {
    backgroundColor: "black",
    borderRadius: 20,
    paddingVertical: 6,
    width: 120,
    alignItems: "center",
    position: "relative",
  },
  expensesButtonText: {
    fontWeight: "bold",
    color: "white",
  },
  expensesListContainer: {
    width: "100%",
    marginTop: 10,
    height: 400, 
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 10,
  },
  expenseRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom: 8,
  },
  expenseDate: {
    flex: 1,
    fontWeight: "bold",
  },
  expenseName: {
    flex: 2,
    textAlign: "center",
  },
  expenseAmount: {
    flex: 1,
    textAlign: "right",
    fontWeight: "bold",
  },
});

export default AllExpensesOverviewScreen;
