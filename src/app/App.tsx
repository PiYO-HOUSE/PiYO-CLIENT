import { captureException } from '@sentry/react'
import { RouterProvider } from 'react-router/dom'

import { QueryProvider } from '@app/providers/query-provider'
import { router } from '@app/router/router'

import { Toaster } from '@shared/components/toast/toaster'

const App = () => {
  return (
    <QueryProvider>
      <RouterProvider router={router} onError={(error) => captureException(error)} />
      <Toaster />
    </QueryProvider>
  )
}

export default App
