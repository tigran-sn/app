import { Outlet } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import Navigation from '@/components/Navigation'
import styles from './App.module.css'

// ===================================
// MAIN APP COMPONENT
// ===================================

function App() {
  return (
    <AuthProvider>
      <div className={styles.app}>
        {/* Global Navigation */}
        <Navigation />
        
        {/* Main Content Area */}
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </AuthProvider>
  )
}

export default App 