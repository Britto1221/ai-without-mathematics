import React from 'react';
import { useState } from 'react';
import { AdminLayout } from '../components/admin/AdminLayout.jsx';
import { AnalyticsOverview } from '../components/admin/AnalyticsOverview.jsx';
import { PlatformTable } from '../components/admin/PlatformTable.jsx';
import { SettingsForm } from '../components/admin/SettingsForm.jsx';
import { SubscriberTable } from '../components/admin/SubscriberTable.jsx';
import { BulkEmailComposer } from '../components/admin/BulkEmailComposer.jsx';
import { BlogManager } from '../components/admin/BlogManager.jsx';
import { TestimonialManager } from '../components/admin/TestimonialManager.jsx';

export function AdminDashboardPage() {
  const [section, setSection] = useState('Overview');
  return (
    <AdminLayout active={section} onChange={setSection}>
      {section === 'Overview' && <AnalyticsOverview compact />}
      {section === 'Purchase Platforms' && <PlatformTable />}
      {section === 'Site Settings' && <SettingsForm />}
      {section === 'Analytics' && <AnalyticsOverview />}
      {section === 'Subscribers' && <SubscriberTable />}
      {section === 'Email Campaigns' && <BulkEmailComposer />}
      {section === 'Blog Posts' && <BlogManager />}
      {section === 'Testimonials' && <TestimonialManager />}
    </AdminLayout>
  );
}
