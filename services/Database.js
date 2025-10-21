import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

// Chave para armazenar os registros no AsyncStorage
const STORAGE_KEY = '@DiarioFit_Registros';

/**
 * Função para carregar os registros do AsyncStorage.
 * @returns {Array} Lista de registros ou array vazio em caso de erro.
 */
export const carregarDados = async () => {
  console.log("Serviço de DB: Carregando dados...");
  try {
    // Tenta obter a string JSON do armazenamento local
    const jsonString = await AsyncStorage.getItem(STORAGE_KEY);
    
    if (jsonString !== null) {
      const dados = JSON.parse(jsonString);

      // Mapeia para garantir que todos os campos necessários existam
      return dados.map(reg => ({
        id: reg.id,
        data: reg.data || new Date().toLocaleDateString('pt-BR'),
        agua: reg.agua ?? 0,
        exercicio: reg.exercicio ?? 0,
        calorias: reg.calorias ?? 0
      }));
    }
  } catch (e) {
    // Se der erro, registra no console e avisa o usuário
    console.error("Erro ao carregar dados do AsyncStorage:", e);
    // Não usamos Alert.alert aqui para evitar interrupções no startup
  }
  return []; // Retorna lista vazia se não houver dados ou der erro
};

/**
 * Função para salvar os registros no AsyncStorage.
 * @param {Array} registros - Lista atualizada de registros.
 */
export const salvarDados = async (registros) => {
  console.log("Serviço de DB: Salvando dados...");
  try {
    const jsonString = JSON.stringify(registros, null, 2);
    await AsyncStorage.setItem(STORAGE_KEY, jsonString);
  } catch (e) {
    console.error("Erro ao salvar dados no AsyncStorage:", e);
    Alert.alert("Erro", "Falha ao salvar os dados. Verifique o console.");
  }
};
