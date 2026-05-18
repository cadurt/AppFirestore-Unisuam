// App.js
import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  SafeAreaView, 
  ActivityIndicator, 
  Keyboard,
  StatusBar
} from 'react-native';
import { db } from './firebaseConfig';
import { collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // LEITURA (Read)
  useEffect(() => {
    const q = query(collection(db, "tarefas"), orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const list = [];
      querySnapshot.forEach((doc) => {
        list.push({ ...doc.data(), id: doc.id });
      });
      setTasks(list);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // INSERÇÃO (Create)
  const handleAddTask = async () => {
    if (task.trim() === '') return;

    try {
      await addDoc(collection(db, "tarefas"), {
        nome: task,
        createdAt: new Date()
      });
      setTask('');
      Keyboard.dismiss();
    } catch (error) {
      console.error("Erro ao adicionar documento: ", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0F19" />
      
      <View style={styles.header}>
        <Text style={styles.title}>TaskMaster</Text>
        <Text style={styles.subtitle}>UNISUAM • Formadora III</Text>
      </View>

      {/* Formulário de Cadastro */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="O que precisa ser feito?"
          placeholderTextColor="#4B5563"
          value={task}
          onChangeText={(text) => setTask(text)}
        />
        <TouchableOpacity style={styles.button} onPress={handleAddTask}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Listagem dos Dados */}
      {loading ? (
        <ActivityIndicator size="large" color="#3B82F6" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={styles.taskItem}>
              <View style={styles.indicator} />
              <Text style={styles.taskText}>{item.nome}</Text>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Nenhuma tarefa pendente.</Text>
              <Text style={styles.emptySubText}>Foque no descanso ou crie uma nova!</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19', // Fundo Preto Azulado Profundo
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F3F4F6', // Texto quase branco
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B82F6', // Azul Elétrico Neon
    textTransform: 'uppercase',
    marginTop: 4,
    letterSpacing: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  input: {
    flex: 1,
    backgroundColor: '#1F2937', // Cinza Escuro
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 16,
    color: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#374151',
  },
  button: {
    backgroundColor: '#3B82F6', // Azul Elétrico
    marginLeft: 12,
    paddingHorizontal: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: 'bold',
  },
  taskItem: {
    backgroundColor: '#111827', // Preto Suave
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  indicator: {
    width: 4,
    height: 24,
    backgroundColor: '#3B82F6', // Detalhe em azul na lateral da tarefa
    borderRadius: 2,
    marginRight: 14,
  },
  taskText: {
    fontSize: 16,
    color: '#E5E7EB',
    flex: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 16,
    fontWeight: '600',
  },
  emptySubText: {
    color: '#4B5563',
    fontSize: 14,
    marginTop: 4,
  }
});