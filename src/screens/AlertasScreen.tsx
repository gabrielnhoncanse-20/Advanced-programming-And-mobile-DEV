import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';

// 1. Interface TypeScript compartilhada para garantir a consistência dos dados
interface RecursoLunar {
  id: number;
  nome: string;
  tipo: 'AGUA' | 'ENERGIA' | 'CLIMATIZACAO';
  valorLeitura: number;
  status: 'OPERACIONAL' | 'CRITICO' | 'MANUTENCAO';
}

export default function AlertasScreen() {
  const [alertas, setAlertas] = useState<RecursoLunar[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);

  // 2. useEffect para monitorar os dados da API Spring Boot
  useEffect(() => {
    // Altere para o IP correto da sua máquina local
    const API_URL = 'http://192.168.X.X:8080/api/recursos';

    fetch(API_URL)
      .then((response) => response.json())
      .then((data: RecursoLunar[]) => {
        // FILTRAGEM: Filtra apenas os sensores que estão em estado CRITICO
        const apenasCriticos = data.filter(item => item.status === 'CRITICO');
        setAlertas(apenasCriticos);
        setCarregando(false);
      })
      .catch(() => {
        // MOCK DE BACKUP: Dados simulados se a API estiver offline para o teste em sala
        const dadosSimulados: RecursoLunar[] = [
          { id: 1, nome: 'Reservatório de Água R1', tipo: 'AGUA', valorLeitura: 78, status: 'OPERACIONAL' },
          { id: 2, nome: 'Matriz Fotovoltaica Sul', tipo: 'ENERGIA', valorLeitura: 92, status: 'OPERACIONAL' },
          { id: 3, nome: 'Atuador do Braço Externo', tipo: 'CLIMATIZACAO', valorLeitura: 115, status: 'CRITICO' },
          { id: 4, nome: 'Pressão da Tubulação de Fluido', tipo: 'AGUA', valorLeitura: 140, status: 'CRITICO' }
        ];
        
        // Aplica o mesmo filtro nos dados simulados
        const apenasCriticosMock = dadosSimulados.filter(item => item.status === 'CRITICO');
        setAlertas(apenasCriticosMock);
        setCarregando(false);
      });
  }, []);

  // 3. Renderização dos cards de alerta com destaque visual vermelho
  const renderAlerta = ({ item }: { item: RecursoLunar }) => (
    <View style={styles.cardAlerta}>
      <View style={styles.faixaAlerta} />
      <View style={styles.conteudoAlerta}>
        <Text style={styles.txtAlertaTitulo}>⚠️ ALERTA DE ANOMALIA</Text>
        <Text style={styles.txtAlertaComponente}>{item.nome}</Text>
        <Text style={styles.txtAlertaDetalhe}>
          Setor: <Text style={{fontWeight: 'bold'}}>{item.tipo}</Text> | Leitura: {item.valorLeitura}%
        </Text>
      </View>
    </View>
  );

  if (carregando) {
    return (
      <View style={styles.containerCentro}>
        <ActivityIndicator size="large" color="#E74C3C" />
        <Text style={styles.txtCarregando}>Varrendo sistemas à procura de falhas...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.tituloSecao}>Painel de Incidentes Críticos</Text>
      
      {alertas.length === 0 ? (
        <View style={styles.containerSucesso}>
          <Text style={styles.txtSucessoIcone}>✅</Text>
          <Text style={styles.txtSucesso}>Nenhuma anomalia detetada.</Text>
          <Text style={styles.txtSucessoSub}>Todos os recursos da Base Lunar operam dentro dos limites nominais seguros.</Text>
        </View>
      ) : (
        <FlatList
          data={alertas}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderAlerta}
          contentContainerStyle={styles.lista}
        />
      )}
    </View>
  );
}

// 4. Estilização voltada para painéis de monitoramento de risco
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF5F5', padding: 15 },
  containerCentro: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F7FA' },
  tituloSecao: { fontSize: 18, fontWeight: 'bold', color: '#C0392B', marginBottom: 15, textTransform: 'uppercase' },
  lista: { paddingBottom: 20 },
  cardAlerta: { flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 8, marginBottom: 12, elevation: 3, overflow: 'hidden' },
  faixaAlerta: { width: 8, backgroundColor: '#E74C3C' },
  conteudoAlerta: { flex: 1, padding: 15 },
  txtAlertaTitulo: { fontSize: 11, fontWeight: 'bold', color: '#E74C3C', letterSpacing: 1, marginBottom: 4 },
  txtAlertaComponente: { fontSize: 16, fontWeight: 'bold', color: '#2C3E50' },
  txtAlertaDetalhe: { fontSize: 13, color: '#7F8C8D', marginTop: 5 },
  txtCarregando: { marginTop: 10, color: '#7F8C8D', fontSize: 14 },
  containerSucesso: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 },
  txtSucessoIcone: { fontSize: 50, marginBottom: 15 },
  txtSucesso: { fontSize: 18, fontWeight: 'bold', color: '#27AE60', marginBottom: 5 },
  txtSucessoSub: { fontSize: 13, color: '#7F8C8D', textAlign: 'center', lineHeight: 18 }
});