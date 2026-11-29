// Funções auxiliares usadas em mais de uma tela (como o utils do exemplo do professor)

// Endereço do back-end (precisa estar rodando: cd backend && npm start)
export const API = 'http://localhost:3000';

// Converte "2026-09-25" em "25/09/2026"
export function formatarData(data) {
    return data.split('-').reverse().join('/');
}
