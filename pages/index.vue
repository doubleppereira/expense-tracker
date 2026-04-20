<template>
  <div class="container">
    <h1>💰 Expense Tracker</h1>
    
    <form @submit.prevent="handleAddExpense" class="form">
      <input 
        v-model="newExpense.title" 
        placeholder="Expense title"
        required
      />
      <input 
        v-model.number="newExpense.amount" 
        type="number" 
        placeholder="Amount"
        required
      />
      <select v-model="newExpense.category" required>
        <option value="">Select category</option>
        <option value="food">Food</option>
        <option value="transport">Transport</option>
        <option value="entertainment">Entertainment</option>
        <option value="other">Other</option>
      </select>
      <button type="submit">Add Expense</button>
    </form>

    <div class="expenses-list">
      <h2>Recent Expenses</h2>
      <div v-if="expenses.length === 0" class="empty">No expenses yet</div>
      <div v-for="expense in expenses" :key="expense.id" class="expense-item">
        <div class="expense-info">
          <h3>{{ expense.title }}</h3>
          <p class="category">{{ expense.category }}</p>
        </div>
        <div class="expense-amount">${{ expense.amount }}</div>
        <button @click="handleDelete(expense.id)" class="delete-btn">×</button>
      </div>
    </div>

    <div class="summary" v-if="total > 0">
      <strong>Total: ${{ total }}</strong>
    </div>
  </div>
</template>

<script setup lang="ts">
const { expenses, addExpense, loadExpenses, deleteExpense } = useExpenses();

const newExpense = reactive({
  title: '',
  amount: 0,
  category: ''
});

const total = computed(() => 
  expenses.value.reduce((sum, e) => sum + e.amount, 0)
);

const handleAddExpense = async () => {
  await addExpense(newExpense.title, newExpense.amount, newExpense.category);
  newExpense.title = '';
  newExpense.amount = 0;
  newExpense.category = '';
};

const handleDelete = async (id: string) => {
  await deleteExpense(id);
};

onMounted(() => {
  loadExpenses();
});
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  color: #333;
}

.form {
  display: grid;
  gap: 10px;
  margin-bottom: 30px;
  padding: 20px;
  background: #f5f5f5;
  border-radius: 8px;
}

input, select, button {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

button {
  background: #2ecc71;
  color: white;
  cursor: pointer;
  border: none;
  font-weight: bold;
}

button:hover {
  background: #27ae60;
}

.expenses-list {
  margin: 20px 0;
}

.expense-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: white;
  border: 1px solid #eee;
  border-radius: 4px;
  margin-bottom: 10px;
}

.expense-info h3 {
  margin: 0;
  color: #333;
}

.category {
  font-size: 12px;
  color: #999;
  margin: 5px 0 0 0;
}

.expense-amount {
  font-weight: bold;
  color: #2ecc71;
  min-width: 80px;
  text-align: right;
}

.delete-btn {
  background: #e74c3c;
  color: white;
  width: 30px;
  height: 30px;
  padding: 0;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 18px;
}

.delete-btn:hover {
  background: #c0392b;
}

.summary {
  text-align: center;
  padding: 20px;
  background: #ecf0f1;
  border-radius: 4px;
  font-size: 18px;
  color: #2c3e50;
}

.empty {
  text-align: center;
  color: #999;
  padding: 20px;
}
</style>
