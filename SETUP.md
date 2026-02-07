## Setup do Projeto — Feedback Sentinel

Este documento descreve o passo a passo para configurar e executar o projeto **Feedback Sentinel** localmente utilizando **n8n** e **Google Sheets**.

---

Pré-requisitos

Antes de começar, você precisa ter:

- **Node.js** instalado (versão LTS recomendada)
- **n8n** instalado globalmente
- Uma **conta Google**
- Acesso ao **Google Sheets**
- Uma ferramenta para testes de API (ex: Insomnia ou Postman)

---

Passo 1 — Instalar e iniciar o n8n

Instale o n8n globalmente:

```bash
npm install -g n8n
Inicie o n8n:

n8n
A interface ficará disponível em:

http://localhost:5678
```

Passo 2 — Importar o workflow
Abra o n8n no navegador

Clique em Import workflow

Selecione o arquivo:

workflow-feedback-sentinel.json
Salve o workflow

Passo 3 — Configurar o Webhook
No node Webhook:

HTTP Method: POST

Path: feedback-sentinel

Respond: Using Respond to Webhook node

Após salvar, o endpoint ficará assim:

<http://localhost:5678/webhook/feedback-sentinel>

Esse endpoint receberá os feedbacks no formato:

{
  "text": "Péssimo atendimento, demorou muito"
}

Passo 4 — Lógica de classificação (Code Node)
O node Code é responsável por:

normalizar o texto (minúsculas e sem acentos)

identificar palavras negativas

definir o sentimento

gerar data formatada

O código completo pode ser encontrado em:

/code/sentiment-analysis.js

Passo 5 — Configurar Google Sheets
5.1 Criar a planilha
Crie uma planilha no Google Sheets com as seguintes colunas:

sentiment | data | text
5.2 Criar Service Account
Acesse: <https://console.cloud.google.com>

Crie um novo projeto

Ative a Google Sheets API

Crie uma Service Account

Gere uma chave do tipo JSON

5.3 Conectar no n8n
No n8n:

Vá em Credentials

Crie uma credencial do tipo Google Sheets (Service Account)

Preencha:

Client Email (do JSON)

Private Key (copiar exatamente, incluindo BEGIN e END)

⚠️ Certifique-se de manter as quebras de linha da chave privada.

5.4 Compartilhar a planilha
Compartilhe a planilha com o email da Service Account, dando permissão de Editor.

Passo 6 — Testar o fluxo
Envie um POST para o webhook usando Insomnia ou Postman:

{
  "text": "Atendimento péssimo, não recomendo"
}
Resultado esperado:

Registro criado no Google Sheets

Sentimento classificado corretamente

Resposta JSON retornada pelo webhook

Passo 7 — Criar gráficos (opcional)
No Google Sheets:

Selecione a coluna sentiment

Vá em Inserir → Gráfico

Escolha:

Tipo: Pizza ou Colunas

Ajuste as cores:

🔴 Negativo

🟢 Positivo

Setup concluído!
O projeto agora está pronto para:
receber feedbacks em tempo real
classificar sentimento automaticamente
armazenar dados de forma estruturada
gerar visualizações simples para análise.
