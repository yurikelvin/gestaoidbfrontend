import React from 'react';
import { Container } from '@mantine/core';
import { useRouter } from 'next/router';
import AuthGuard from '../../components/AuthGuard';
import Layout from '../../components/Layout';
import PageHeader from '../../components/PageHeader';
import SchedulingEmptyState from '../../components/scheduling/SchedulingEmptyState';
import SchedulingModuleNav from '../../components/scheduling/SchedulingModuleNav';
import { useLanguage } from '../../i18n';

export default function MinhasEscalasPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const memberEntry = router.query.entry === 'member';

  return (
    <AuthGuard>
      <Layout>
        <Container size="lg" py="md">
          <PageHeader
            title={t.scheduling.mySchedulesTitle}
            description={t.scheduling.mySchedulesDescription}
          />
          <SchedulingModuleNav showChurchTab={!memberEntry} />
          <SchedulingEmptyState
            title={t.scheduling.myScheduleEmptyTitle}
            description={t.scheduling.myScheduleEmptyDescription}
          />
        </Container>
      </Layout>
    </AuthGuard>
  );
}
