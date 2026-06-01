// 1. Centralização do IP da máquina local onde corre o Spring Boot
// Dica: Substitua o '192.168.X.X' pelo IP do seu computador na rede Wi-Fi
const BASE_IP = '192.168.X.X'; 
const PORTA   = '8080';

export const API_BASE_URL = `http://${BASE_IP}:${PORTA}/api/recursos`;

/**
 * Interface TypeScript reutilizável para tipagem de dados 
 * dos sensores e recursos em qualquer ecrã do sistema.
 */
export interface RecursoLunar {
  id: number;
  nome: string;
  tipo: 'AGUA' | 'ENERGIA' | 'CLIMATIZACAO';
  valorLeitura: number;
  status: 'OPERACIONAL' | 'CRITICO' | 'MANUTENCAO';
}