import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { TransactionProvider } from './context/TransactionContext';

// Layouts
import { AuthLayout } from './layouts/AuthLayout';
import { MainLayout } from './layouts/MainLayout';

// Pages
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Transactions } from './pages/Transactions';
import { Categories } from './pages/Categories';
import { Budget } from './pages/Budget';
import { Savings } from './pages/Savings';
import { Debts } from './pages/Debts';
import { Analytics } from './pages/Analytics';
import { CalendarView } from './pages/Calendar';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <TransactionProvider>
            <BrowserRouter>
              <Routes>
                {/* Public / Auth Routes */}
                <Route element={<AuthLayout />}>
                  <Route path="/login" element={<Login />} />
                </Route>

                {/* Protected Routes */}
                <Route element={<MainLayout />}>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/transactions" element={<Transactions />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/budget" element={<Budget />} />
                  <Route path="/savings" element={<Savings />} />
                  <Route path="/debts" element={<Debts />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/calendar" element={<CalendarView />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/settings" element={<Settings />} />
                </Route>

                {/* Catch all */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 3000,
                className: '!bg-white dark:!bg-surface-900 !text-surface-900 dark:!text-white !border !border-surface-200 dark:!border-surface-800 !rounded-xl !shadow-lg',
                success: {
                  iconTheme: {
                    primary: '#10b981',
                    secondary: '#fff',
                  },
                },
                error: {
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                }
              }}
            />
          </TransactionProvider>
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
