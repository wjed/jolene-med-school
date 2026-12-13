import { lazy, Suspense, useEffect, useState } from 'react';
import Layout from './components/Layout';
import { NAV_ITEMS } from './navigation';
import './index.css';

const Dashboard = lazy(() => import('./components/Dashboard'));
const SchoolMatcher = lazy(() => import('./components/SchoolMatcher'));
const MyList = lazy(() => import('./components/MyList'));
const Timeline = lazy(() => import('./components/ApplicationPlan'));
const ProfileEditor = lazy(() => import('./components/ProfileEditor'));

const SITE_TITLE = "Jolene's med school plan";

// The open tab lives in the address (#/schools), so a refresh or the back button keeps your place.
function tabFromHash() {
  const id = window.location.hash.replace(/^#\/?/, '');
  return NAV_ITEMS.some((item) => item.id === id) ? id : 'overview';
}

export default function App() {
  const [activeTab, setActiveTab] = useState(tabFromHash);

  useEffect(() => {
    function onHashChange() {
      setActiveTab(tabFromHash());
      window.scrollTo({ top: 0 });
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const label = NAV_ITEMS.find((item) => item.id === activeTab)?.label;
    document.title = activeTab === 'overview' || !label ? SITE_TITLE : `${label} | ${SITE_TITLE}`;
  }, [activeTab]);

  function openTab(id) {
    if (id === activeTab) {
      window.scrollTo({ top: 0 });
      return;
    }
    window.location.hash = `/${id}`;
  }

  return (
    <Layout activeTab={activeTab} onNavigate={openTab}>
      <Suspense fallback={<p className="loading">Loading...</p>}>
        {activeTab === 'overview' && <Dashboard onNavigate={openTab} />}
        {activeTab === 'schools' && <SchoolMatcher onNavigate={openTab} />}
        {activeTab === 'my-list' && <MyList onNavigate={openTab} />}
        {activeTab === 'timeline' && <Timeline />}
        {activeTab === 'profile' && <ProfileEditor />}
      </Suspense>
    </Layout>
  );
}
