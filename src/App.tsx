import { FavoritesProvider } from './presentation/context/FavoritesContext'
import { SearchPage } from './presentation/pages/SearchPage'

export default function App() {
  return (
    <FavoritesProvider>
      <SearchPage />
    </FavoritesProvider>
  )
}
