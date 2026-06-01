import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';

// 1. Definição da Interface TypeScript para garantir a tipagem do Recurso
interface RecursoLunar {
  id: number;
  nome: string;       // ex: "Tanque de Água Reciclada", "Painel Solar Alfa"
  tipo: 'AGUA' | 'ENERGIA' | 'CLIMATIZACAO';
  valorLeitura: number; // ex: 85 (em % ou kW)
  status: 'OPERACIONAL' | 'CRITICO' | 'MANUTENCAO';
}

export default function HomeScreen() {
  // 2. Declaração dos Estados com useState e Tipagem Estrita
  const [recursos, setRecursos] = useState<RecursoLunar[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);

  // 3. Uso do useEffect para buscar os dados da API Spring Boot (GET)
  useEffect(() => {
    // Substitua pelo IP da sua máquina onde o Spring Boot está rodando (não use localhost no emulador)
    const API_URL = 'http://192.168.X.X:8080/api/recursos'; 

    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erro ao conectar com a API da Base Lunar');
        }
        return response.json();
      })
      .then((data: RecursoLunar[]) => {
        setRecursos(data);
        setCarregando(false);
      })
      .catch((err) => {
        setErro(err.message);
        setCarregando(false);

        // MODALIDADE DE BACKUP (MOCK): Caso a API esteja desligada, o app não crasha
        setRecursos([
          { id: 1, nome: 'Reservatório de Água R1', tipo: 'AGUA', valorLeitura: 78, status: 'OPERACIONAL' },
          { id: 2, nome: 'Matriz Fotovoltaica Sul', tipo: 'ENERGIA', valorLeitura: 92, status: 'OPERACIONAL' },
          { id: 3, nome: 'Atuador do Braço Externo', tipo: 'CLIMATIZACAO', valorLeitura: 115, status: 'CRITICO' },
        ]);
      });
  }, []);

  // 4. Renderização do item da lista
  const renderItem = ({ item }: { item: RecursoLunar }) => (
    <View style={[styles.card, item.status === 'CRITICO' ? styles.cardCritico : styles.cardNormal]}> 
      <View style={styles.cardHeader}>
        <Text style={styles.txtNome}>{item.nome}</Text>
        <Text style={styles.txtTipo}>{item.tipo}</Text>
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.txtLeitura}>Leitura Atual: {item.valorLeitura}%</Text>
        <Text style={[styles.txtStatus, item.status === 'CRITICO' ? styles.txtStatusCritico : styles.txtStatusOk]}>
          Status: {item.status}
        </Text>
      </View>
    </View>
  );

  if (carregando) {
    return (
      <View style={styles.containerCentro}>
        <ActivityIndicator size="large" color="#1F497D" />
        <Text style={styles.txtAviso}>Acedendo aos sistemas da Base Lunar...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.tituloSecao}>Telemetria em Tempo Real</Text>
      {erro && <Text style={styles.txtErro}>Aviso: Exibindo dados locais offline.</Text>}
      
      <FlatList
        data={recursos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.lista}
      />
    </View>
  );
}

// 5. Estilização Alinhada à Identidade Visual de Engenharia do Projeto
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', padding: 15 },
  containerCentro: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F7FA' },
  tituloSecao: { fontSize: 18, fontWeight: 'bold', color: '#1F497D', marginBottom: 15, textTransform: 'uppercase' },
  lista: { paddingBottom: 20 },
  card: { backgroundColor: '#ffffff', borderRadius: 8, padding: 15, marginBottom: 12, elevation: 2, borderLeftWidth: 5 },
  cardNormal: { borderLeftColor: '#1F497D' },
  cardCritico: { borderLeftColor: '#E74C3C' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#ECF0F1', paddingBottom: 5 },
  txtNome: { fontSize: 16, fontWeight: 'bold', color: '#2C3E50' },
  txtTipo: { fontSize: 12, fontWeight: 'bold', color: '#7F8C8D', backgroundColor: '#ECF0F1', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  cardBody: { flexDirection: 'column' },
  txtLeitura: { fontSize: 14, color: '#34495E' },
  txtStatus: { fontSize: 14, fontWeight: 'bold', marginTop: 5 },
  txtStatusOk: { color: '#27AE60' },
  txtStatusCritico: { color: '#E74C3C' },
  txtAviso: { marginTop: 10, color: '#7F8C8D', fontSize: 14 },
  txtErro: { color: '#D35400', backgroundColor: '#FED797', padding: 8, borderRadius: 5, marginBottom: 10, fontSize: 12, textAlign: 'center' }
});