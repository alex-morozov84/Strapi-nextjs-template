import { isServer, QueryClient } from '@tanstack/react-query'

// данные считаются "свежими" в течение 1 минуты после их получения.
// Это важно для SSR, чтобы избежать немедленного повторного
// запроса данных на клиенте после загрузки страницы.
const makeQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // With SSR, we usually want to set some default staleTime
        // above 0 to avoid refetching immediately on the client
        staleTime: 60 * 1000,
      },
    },
  })
}

let browserQueryClient: QueryClient | undefined = undefined

// На сервере: каждый раз создаётся новый QueryClient.
// Это нужно, потому что сервер рендерит страницы независимо для каждого запроса,
// и состояние не должно сохраняться между ними.
// В браузере: создаётся один экземпляр browserQueryClient,
// который сохраняется в глобальной переменной.
// Если он уже существует, повторно не создаётся.
export const getQueryClient = () => {
  if (isServer) {
    return makeQueryClient()
  } else {
    if (!browserQueryClient) browserQueryClient = makeQueryClient()

    return browserQueryClient
  }
}
