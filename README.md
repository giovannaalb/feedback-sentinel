🛡️ Feedback Sentinel

Sistema automatizado de monitoramento e classificação de feedbacks de usuários, desenvolvido com n8n, com foco em análise rápida de sentimento e apoio à tomada de decisão.
Este projeto foi desenvolvido como projeto de portfólio, simulando um cenário real enfrentado por equipes de produto, marketing ou atendimento ao cliente.

🎯 Objetivo do Projeto

Automatizar o fluxo de:
recebimento de feedbacks
classificação de sentimento
armazenamento estruturado dos dados
visualização simples para análise rápida
Tudo isso sem depender de interfaces complexas ou modelos de IA pesados.

🔄 Funcionamento do Sistema

Um feedback é enviado via Webhook (formulário, API ou ferramenta externa)
O texto é processado e classificado como Positivo ou Negativo
O resultado é salvo automaticamente em uma planilha do Google Sheets
Os dados alimentam gráficos para análise do sentimento geral

Fluxo no n8n
Webhook → Code → IF → Google Sheets → Respond to Webhook

🧠 Lógica de Classificação
A classificação de sentimento é baseada na identificação de palavras-chave negativas, como:
ruim, péssimo, horrível
lento, travou, erro, falha
não recomendo, odiei, frustrado
Caso nenhuma palavra negativa seja identificada, o feedback é classificado como Positivo.
A lógica utiliza um flag booleano (ehNegativo), garantindo decisões confiáveis no fluxo e evitando comparações frágeis de texto.
A abordagem foi mantida simples intencionalmente para garantir previsibilidade, baixo custo computacional e facilidade de manutenção.

📊 Visualização de Dados
Os feedbacks classificados são armazenados no Google Sheets e utilizados para gerar gráficos que mostram:
proporção de feedbacks positivos vs negativos
visão geral da percepção dos usuários

As cores seguem convenção semântica:

🟢 Positivo

🔴 Negativo

🛠️ Tecnologias Utilizadas

n8n — automação e orquestração de fluxos
JavaScript — processamento e classificação do texto
Google Sheets API — persistência e visualização dos dados
Webhooks — entrada de dados em tempo real

📌 Possíveis Evoluções
inclusão da categoria Neutro
análise por intensidade do feedback
envio de alertas (Slack, Discord, etc.)
uso de NLP ou IA para classificação mais avançada
dashboard dedicado (ex: Looker Studio)

🧪 Exemplo de Entrada
{
  "text": "Péssimo atendimento, demorou muito"
}

🧪 Exemplo de Saída
{
  "text": "Péssimo atendimento, demorou muito",
  "sentiment": "Negativo",
  "data": "05/02/2026 14:32"
}