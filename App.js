import React, { useState, useEffect } from 'react';
import { 
  Text, View, StyleSheet, ScrollView, SafeAreaView, 
  ActivityIndicator, Alert, Button 
} from 'react-native';

import Database from './services/Database';
import Formulario from './components/Formulario';
import ListaRegistros from './components/ListaRegistros';
import Grafico from './components/Grafico';

export default function App() {
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [registroEmEdicao, setRegistroEmEdicao] = useState(null);
  const [ordenacao, setOrdenacao] = useState('recentes');

  useEffect(() => {
    carregarRegistros();
  }, []);

  async function carregarRegistros() {
    const dados = await Database.carregarDados();
    setRegistros(dados);
    setCarregando(false);
  }

  async function salvarRegistro(agua, exercicio, calorias) {
    const aguaNum = parseInt(agua) || 0;
    const exercicioNum = parseInt(exercicio) || 0;
    const caloriasNum = parseInt(calorias) || 0;

    if (aguaNum < 0 || exercicioNum < 0 || caloriasNum < 0) {
      return Alert.alert("Erro de Validação", "Nenhum valor pode ser negativo.");
    }

    if (registroEmEdicao) {
      const registrosAtualizados = registros.map(reg =>
        reg.id === registroEmEdicao.id
          ? { ...reg, agua: aguaNum, exercicio: exercicioNum, calorias: caloriasNum }
          : reg
      );
      setRegistros(registrosAtualizados);
      await Database.salvarDados(registrosAtualizados);
      Alert.alert("Sucesso!", "Registro atualizado!");
    } else {
      const novoRegistro = { 
        id: new Date().getTime(), 
        data: new Date().toLocaleDateString('pt-BR'),
        agua: aguaNum, 
        exercicio: exercicioNum, 
        calorias: caloriasNum 
      };
      const novosRegistros = [...registros, novoRegistro];
      setRegistros(novosRegistros);
      await Database.salvarDados(novosRegistros);
      Alert.alert("Sucesso!", "Registro salvo!");
    }

    setRegistroEmEdicao(null);
  }

  async function excluirRegistro(id) {
    const registrosAtualizados = registros.filter(reg => reg.id !== id);
    setRegistros(registrosAtualizados);
    await Database.salvarDados(registrosAtualizados);
    Alert.alert("Sucesso!", "Registro deletado!");
  }

  const handleIniciarEdicao = (reg) => setRegistroEmEdicao(reg);
  const handleCancelarEdicao = () => setRegistroEmEdicao(null);

  let registrosExibidos = [...registros];
  if (ordenacao === 'maior_agua') {
    registrosExibidos.sort((a,b) => b.agua - a.agua);
  } else {
    registrosExibidos.sort((a,b) => b.id - a.id);
  }

  if (carregando) {
    return (
      <View style={styles.containerLoading}>
        <ActivityIndicator size="large" color="#00796b" />
        <Text style={{ marginTop: 10, color: '#00796b' }}>Carregando dados...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>💪 Meu Diário Fit</Text>

      <Grafico registros={registrosExibidos} />

      <Formulario 
        onSave={salvarRegistro} 
        registroEmEdicao={registroEmEdicao} 
        onCancel={handleCancelarEdicao} 
      />

      <View style={styles.ordenacaoContainer}>
        <Button 
          title="Mais Recentes" 
          onPress={() => setOrdenacao('recentes')} 
          color={ordenacao === 'recentes' ? '#00796b' : '#607d8b'}
        />
        <Button 
          title="Maior Água" 
          onPress={() => setOrdenacao('maior_agua')} 
          color={ordenacao === 'maior_agua' ? '#00796b' : '#607d8b'}
        />
      </View>

      <ScrollView style={styles.listaScroll}>
        <ListaRegistros 
          registros={registrosExibidos} 
          onEdit={handleIniciarEdicao} 
          onDelete={excluirRegistro} 
        />
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e0f7fa',
    padding: 20,
  },
  containerLoading: {
    flex: 1,
    backgroundColor: '#e0f7fa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#004d40',
  },
  ordenacaoContainer: {
    flexDirection: 'row', 
    justifyContent: 'space-around',
    marginBottom: 15, 
    marginTop: 5,
    gap: 10
  },
  listaScroll: {
    flex: 1,
    marginTop: 10,
  },
});