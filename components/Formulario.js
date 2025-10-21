import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function Formulario({ onSave, registroEmEdicao, onCancel }) {
  const [coposAgua, setCoposAgua] = useState('');
  const [minutosExercicio, setMinutosExercicio] = useState('');
  const [calorias, setCalorias] = useState('');

  useEffect(() => {
    if (registroEmEdicao) {
      setCoposAgua(String(registroEmEdicao.agua));
      setMinutosExercicio(String(registroEmEdicao.exercicio));
      setCalorias(String(registroEmEdicao.calorias));
    } else {
      setCoposAgua('');
      setMinutosExercicio('');
      setCalorias('');
    }
  }, [registroEmEdicao]);

  function handleSaveClick() {
    onSave(coposAgua, minutosExercicio, calorias);
    setCoposAgua('');
    setMinutosExercicio('');
    setCalorias('');
  }

  return (
    <View style={styles.form}>
      <TextInput
        placeholder="Copos de água bebidos"
        keyboardType="numeric"
        style={styles.input}
        value={coposAgua}
        onChangeText={setCoposAgua}
      />
      <TextInput
        placeholder="Minutos de exercício"
        keyboardType="numeric"
        style={styles.input}
        value={minutosExercicio}
        onChangeText={setMinutosExercicio}
      />
      <TextInput
        placeholder="Calorias consumidas"
        keyboardType="numeric"
        style={styles.input}
        value={calorias}
        onChangeText={setCalorias}
      />
      <Button title={registroEmEdicao ? "Atualizar Registro" : "Salvar Registro"} onPress={handleSaveClick} />
      {registroEmEdicao && <Button title="Cancelar Edição" color="#e74c3c" onPress={onCancel} />}
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#00796b',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
});
