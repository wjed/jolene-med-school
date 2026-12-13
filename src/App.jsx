import { lazy, Suspense, useState } from 'react';
import Layout from './components/Layout';
import './index.css';

const Dashboard = lazy(() => import('./components/Dashboard'));
const ApplicationPlan = lazy(() => import('./components/ApplicationPlan'));
const ProfileEditor = lazy(() => import('./components/ProfileEditor'));
const SchoolMatcher = lazy(() => import('./components/SchoolMatcher'));
const Simulator = lazy(() => import('./components/Simulator'));
const StrengthReport = lazy(() => import('./components/StrengthReport'));
const AIAdvisor = lazy(() => import('./components/AIAdvisor'));

function TabFallback() {
  return (
    <div style={{ padding: '28px 32px', color: 'var(--text-muted)', fontSize: 13 }}>
      Loading workspace...
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <Suspense fallback={<TabFallback />}>
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'plan' && <ApplicationPlan />}
        {activeTab === 'profile' && <ProfileEditor />}
        {activeTab === 'schools' && <SchoolMatcher />}
        {activeTab === 'simulator' && <Simulator />}
        {activeTab === 'report' && <StrengthReport />}
        {activeTab === 'advisor' && <AIAdvisor />}
      </Suspense>
    </Layout>
  );
}
