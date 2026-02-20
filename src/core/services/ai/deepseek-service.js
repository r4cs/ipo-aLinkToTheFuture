// src/core/services/ai/deepseek-service.js

export class DeepSeekService {
  constructor() {
    this.proxyUrl = '/api/chat'; // A rota do proxy (dominio)
  }

  async sendMessage(messages) {
    try {
      const response = await fetch(this.proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Erro no proxy');
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('Erro ao chamar proxy:', error);
      throw error;
    }
  }
}