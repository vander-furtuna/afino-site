export const FAQ = [
  {
    question: "O Afino é gratuito?",
    answer: "Sim. Ele é gratuito e de código aberto, com a licença Apache 2.0.",
  },
  {
    question: "Por que o Windows mostra um aviso quando abro o instalador?",
    answer:
      "Porque o instalador ainda não tem assinatura digital. Confira se você baixou da página oficial e escolha “Mais informações” e “Executar assim mesmo”. Cada versão traz o código SHA-256 do arquivo, para você comparar.",
  },
  {
    question: "De que computador eu preciso?",
    answer: "De um computador com Windows 11 e processador Intel ou AMD de 64 bits. A instalação pede permissão de administrador.",
  },
  {
    question: "O Afino pesa no computador?",
    answer:
      "Pouco. Ele ocupa 65 MB no disco. Na memória, usa menos de 3 MB com a janela fechada e cerca de 50 MB com ela aberta, pelo Gerenciador de Tarefas. O motor de som funciona dentro do serviço de áudio do Windows e não entra nessa conta.",
  },
  {
    question: "O Afino coleta meus dados?",
    answer:
      "O código do Afino não coleta nada nem acessa a internet. A janela usa partes do Windows App SDK, da Microsoft, que diz coletar dados de uso. O Afino não controla nem recebe esses dados.",
  },
  {
    question: "Como eu removo?",
    answer:
      "Em Configurações do Windows, Aplicativos, escolha Afino e desinstale. Você decide se guarda seus presets. Se o som não voltar, reinicie o computador.",
  },
] as const;
