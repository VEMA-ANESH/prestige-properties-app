
import React from 'react';
import { useAuth } from './contexts/AuthContext';
import { useSite } from './contexts/SiteContext';
import CustomerDashboard from './pages/CustomerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ITAdminDashboard from './pages/ITAdminDashboard';
import PublicSite from './pages/PublicSite';
import ErrorPage from './pages/ErrorPage';
import { UserRole } from './data/users';
import { LoadingSpinner } from './components/icons';
import NotificationContainer from './components/NotificationContainer';
import { useAppData } from './contexts/AppDataContext';

const App: React.FC = () => {
  const { user, loading: authLoading, logout } = useAuth();
  const { maintenanceMode } = useSite();
  const { properties, propertiesLoading } = useAppData();

  if (authLoading || (user && propertiesLoading)) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
        <LoadingSpinner className="w-12 h-12 text-blue-600" />
      </div>
    );
  }

  const renderContent = () => {
    // If not logged in, always show public site.
    if (!user) {
      return <PublicSite properties={properties} loading={propertiesLoading} />;
    }

    // If logged in and maintenance is on (and not IT Admin), show error page.
    if (maintenanceMode && user.role !== UserRole.ITAdmin) {
      return (
        <ErrorPage
          code="403"
          title="Site Under Maintenance"
          message="We are currently performing scheduled maintenance. We'll be back online shortly."
          onLogout={logout}
        />
      );
    }
    
    // Otherwise, show the appropriate dashboard for the logged-in user.
    switch (user.role) {
      case UserRole.Customer:
        return <CustomerDashboard />;
      case UserRole.JrBusinessAdmin:
      case UserRole.BusinessAdmin:
      case UserRole.SuperBusinessAdmin:
        return <AdminDashboard />;
      case UserRole.ITAdmin:
        return <ITAdminDashboard />;
      default:
        // This case should ideally not be reached with the new flow.
        // Fallback to public site by logging out the inconsistent state.
        logout();
        return <PublicSite properties={properties} loading={propertiesLoading} />;
    }
  };

  return (
    <>
      <NotificationContainer />
      {renderContent()}
    </>
  );
};

export default App;
