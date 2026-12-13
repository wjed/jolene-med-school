import { lazy, Suspense, useState } from 'react';
import Layout from './components/Layout';
import './index.css';

const Dashboard = lazy(() => import('./components/Dashboard'));
const ApplicationPlan = lazy(() => import('./components/ApplicationPlan'));
const ProfileEditor = lazy(() => import('./components/ProfileEditor'));
const SchoolMatcher = lazy(() => import('./components/SchoolMatcher'));

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  function openTab(id) {
    setActiveTab(id);
    window.scrollTo({ top: 0 });
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <Suspense fallback={<p className="loading">Loading...</p>}>
        {activeTab === 'dashboard' && <Dashboard onNavigate={openTab} />}
        {activeTab === 'plan' && <ApplicationPlan />}
        {activeTab === 'profile' && <ProfileEditor />}
        {activeTab === 'schools' && <SchoolMatcher />}
      </Suspense>
    </Layout>
  );
}
