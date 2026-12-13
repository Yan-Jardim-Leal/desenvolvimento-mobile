# FarmIPB

Frontend do FarmIPB com mocks de dados.

## Executar

Usa Node.js 22.13.

```bash
npm install
npx expo start
```

## Estrutura

```
src/
  types.ts      interfaces dos dados
  data/         ficheiro de dados local (initialData) e funções de consulta (queries)
  api/          chamadas a serviços externos (meteorologia, QR, notificações)
  context/      DataContext (dados + alterações) e AuthContext (sessão)
  theme/        cores, espaçamentos e tons
  utils/        datas, formatação, rótulos e estatísticas
  components/   componentes reutilizáveis (Button, Card, TaskRow, ...)
  navigation/   Stack e Bottom Tabs de cada perfil (auth, admin, agricultor, operador)
  screens/      ecrãs agrupados por área
```

Os dados são carregados do ficheiro local com `useState` + `useEffect` no `DataContext` e partilhados pelos ecrãs com `useContext`.

## APIs externas

| Funcionalidade | Tecnologia | Onde |
| --- | --- | --- |
| Mapa dos campos | `react-native-maps` (no web mostra um mapa ilustrativo) | Campos, Dashboard do campo |
| Abrir localização | `Linking` para o Google Maps | Dashboard do campo |
| Meteorologia atual | `fetch` à API Open-Meteo | Dashboard do campo, Parcela |
| Imagem do código QR | `Image` com a API QR Server | Parcela |
| Leitura do código QR | `expo-camera` | Ler QR (operador) |
| Lembretes | `expo-notifications` (notificações locais) | Prazos de tarefas (operador), colheitas (agricultor) |

O mapa, a câmara e as notificações só funcionam no telemóvel (Expo Go).
