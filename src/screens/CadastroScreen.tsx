import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';

export default function CadastroScreen() {
  // 1. Estados para capturar os dados do formulário
  const [nome, setNome] = useState<string>('');
  const [tipo, setTipo] = useState<string>('AGUA'); // Valor padrão
  const [valorLeitura, setValorLeitura] = useState<string>('');
  const [enviando, setEnviando] = useState<boolean>(false);

  // 2. Função para processar o clique no botão de envio (POST)
  const handleCadastro = () => {
    // Validação básica dos campos
    if (!nome.trim() || !valorLeitura.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos da telemetria.');
      return;
    }

    const leituraNum = parseFloat(valorLeitura);
    if (isNaN(leituraNum)) {
      Alert.alert('Erro', 'A leitura atual deve ser um número válido.');
      return;
    }

    // Ativa o loading na interface
    setEnviando(true);

    // Montagem do objeto JSON exatamente como o Spring Boot espera receber
    const novoRecurso = {
      nome: nome,
      tipo: tipo,
      valorLeitura: leituraNum,
      status: leituraNum > 100 ? 'CRITICO' : 'OPERACIONAL' // Regra de negócio simples
    };

    // Altere para o IP correto da sua máquina local
    const API_URL = 'http://192.168.X.X:8080/api/recursos';

    // 3. Execução da requisição HTTP POST
    fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(novoRecurso),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Falha ao registar o sensor no servidor.');
        }
        return response.json();
      })
      .then(() => {
        Alert.alert('Sucesso', `O recurso "${nome}" foi registado com sucesso na Base Lunar!`);
        // Limpa o formulário após o sucesso
        setNome('');
        setValorLeitura('');
        setEnviando(false);
      })
      .catch((error) => {
        setEnviando(false);
        // MOCK DE BACKUP: Mensagem amigável caso a API esteja offline para teste em sala
        Alert.alert(
          'Modo Offline',
          `Não foi possível ligar à API, mas o comportamento do formulário (POST) foi validado localmente.\n\nDados simulados: ${JSON.stringify(novoRecurso)}`
        );
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Registo de Novos Recursos / Sensores</Text>
      
      <Text style={styles.label}>Nome do Componente ou Sensor:</Text>
      <TextInput 
        style={styles.input}
        placeholder="Ex: Sensor de Pressão Hidráulica"
        placeholderTextColor="#95A5A6"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Tipo de Recurso Vital:</Text>
      <View style={styles.containerBotoesTipo}>
        {['AGUA', 'ENERGIA', 'CLIMATIZACAO'].map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.botaoTipo, tipo === t ? styles.botaoTipoAtivo : styles.botaoTipoInativo]}
            onPress={() => setTipo(t)}
          >
            <Text style={[styles.txtBotaoTipo, tipo === t ? styles.txtAtivo : styles.txtInativo]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Leitura Inicial do Parâmetro (% ou Valor Nominal):</Text>
      <TextInput 
        style={styles.input}
        placeholder="Ex: 45.2"
        placeholderTextColor="#95A5A6"
        keyboardType="numeric"
        value={valorLeitura}
        onChangeText={setValorLeitura}
      />

      <TouchableOpacity style={styles.botaoEnviar} onPress={handleCadastro} disabled={enviando}>
        {enviando ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.txtBotaoEnviar}>SINCRONIZAR COM O BACKEND</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

// 4. Estilização Profissional de Engenharia
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', padding: 20 },
  titulo: { fontSize: 18, fontWeight: 'bold', color: '#1F497D', marginBottom: 20, textTransform: 'uppercase' },
  label: { fontSize: 14, fontWeight: '600', color: '#2C3E50', marginBottom: 8, marginTop: 10 },
  input: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#BDC3C7', borderRadius: 6, padding: 12, fontSize: 15, color: '#2C3E50', marginBottom: 15 },
  containerBotoesTipo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  botaoTipo: { flex: 1, paddingVertical: 10, borderWidth: 1, borderRadius: 6, alignItems: 'center', marginHorizontal: 4 },
  botaoTipoAtivo: { backgroundColor: '#1F497D', borderColor: '#1F497D' },
  botaoTipoInativo: { backgroundColor: '#ffffff', borderColor: '#BDC3C7' },
  txtBotaoTipo: { fontSize: 11, fontWeight: 'bold' },
  txtAtivo: { color: '#ffffff' },
  txtInativo: { color: '#7F8C8D' },
  botaoEnviar: { backgroundColor: '#27AE60', paddingVertical: 14, borderRadius: 6, alignItems: 'center', marginTop: 20, elevation: 2 },
  txtBotaoEnviar: { color: '#ffffff', fontWeight: 'bold', fontSize: 14, letterSpacing: 1 }
});