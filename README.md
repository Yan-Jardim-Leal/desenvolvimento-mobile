# FarmIPB


## Executar

Usa Node.js 22.13.

```bash
npm install
npx expo start
```

Pequeno relatório:

Desde a última conversa com o professor corrigimos e adicionamos os recursos que faltavam anteriormente.

== APIS ==

api.open-meteo.com -> Para termos os dados meteorológicos

api.qrserver.com -> Gerar a imagem do QR code

react-native-maps -> Mapa dos campos e escolha do local ao registar um campo

Google Maps -> O botão de "abrir pelo google maps"

expo-camera -> Ler o QR code das parcelas

expo-notifications -> Lembretes das tarefas e das colheitas


== Terceira parte ==

Adicionamos a pasta data com a estrutura de dados local (initialData) e as funções de consulta (queries).

Os dados são carregados no DataContext com useState e useEffect e os ecrãs acedem a eles com useContext.

As ações de um perfil aparecem nos outros, por exemplo uma tarefa criada pelo agricultor aparece ao operador e quando ele a conclui o agricultor recebe um alerta.

Como ainda não entramos no backend, os dados ficam apenas em memória.
