import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';

import Sidebar from '../components/Sidebar/Sidebar';
import Header from '../components/Header/Header';

import './AdminLayout.css';

const AdminLayout = () => {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const accessToken = localStorage.getItem('accessToken');

  if(!accessToken) {
    return <Navigate to="/admin/login" replace />
  }
   return (
    <div className="admin-layout">

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="admin-main">

        <Header
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="admin-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default AdminLayout;