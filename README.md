Em pleno domingo, um amigo apareceu com um pedido inesperado: “Você consegue automatizar minha planilha do Google pra eu controlar as figurinhas do álbum da Copa que já tenho?”

Fui atrás de uma forma de rodar scripts em planilhas que persistissem entre sessões (sem desaparecer a cada atualização da página). Foi aí que descobri o AppsScript, o ambiente de automação nativo do Google Workspace. Com ele, resolvi o problema, quando o usuário digita um número na planilha, a célula correspondente é preenchida automaticamente em vermelho (figurinha que falta), quando o número é apagado (significa que a figurinha foi obtida), ele é reimpresso e a célula muda para verde.

A parte técnica funcionou bem. A parte que me chamou atenção veio depois.

O Google Sheets exibe um aviso padrão quando um arquivo contém scripts embutidos. Em teoria, esse aviso é a linha de defesa do usuário. Na prática, a maioria das pessoas já está acostumada a pular telas de consentimento (o mesmo reflexo de clicar “aceitar cookies” ou “permitir acesso" sem ler o que está sendo autorizado). A fadiga de consentimento é um fenômeno bem documentado em segurança da informação, e planilhas com Apps Script não escapam dele.

O que torna isso preocupante é o escopo de permissões que o AppsScript pode solicitar. Dependendo do que o código pede, ele roda com acesso à conta Google do usuário (Drive, Gmail, Contacts). A única barreira real é aquela tela de autorização que quase ninguém lê.

O vetor de ataque é simples e escalável. Um criador de conteúdo distribui uma planilha gratuita (controle financeiro, plano alimentar, rastreador de hábitos) e embute um script que, ao ser autorizado, exfiltra dados da conta. A engenharia social já está pronta: a confiança na marca pessoal do influenciador substitui qualquer análise técnica do que o script realmente executa.

Meu script era sobre figurinhas mas, a mesma mecânica, nas mãos erradas, serviria para coletar dados pessoais sem que o usuário percebesse. Fica a pergunta: quantas planilhas “gratuitas” você já abriu sem verificar o que rodava por trás?






