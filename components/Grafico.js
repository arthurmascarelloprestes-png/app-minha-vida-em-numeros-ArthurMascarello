import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

export default function Grafico({ registros }) {
  if (registros.length < 2) {
    return <Text style={{textAlign:'center', margin:10}}>Adicione pelo menos 2 registros para ver o gráfico.</Text>;
  }

  const data = {
    labels: registros.map(r => new Date(r.id).toLocaleDateString('pt-BR')).reverse(),
    datasets: [{ data: registros.map(r => r.agua).reverse() }]
  };

  return (
    <View>
      <Text style={{textAlign:'center', fontWeight:'bold', fontSize:16}}>Evolução (Água)</Text>
      <LineChart
        data={data}
        width={Dimensions.get('window').width - 40}
        height={220}
        yAxisSuffix=" copos"
        chartConfig={{
          backgroundColor: '#e26a00',
          backgroundGradientFrom: '#fb8c00',
          backgroundGradientTo: '#ffa726',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          style: { borderRadius: 16 },
        }}
        bezier
        style={{ marginVertical: 8, borderRadius: 16 }}
      />
    </View>
  );
}
