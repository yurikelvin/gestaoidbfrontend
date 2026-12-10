import React from 'react';
import { useRouter } from 'next/router';
import { Container } from '@mantine/core';
import AuthGuard from '../../../components/AuthGuard';
import Layout from '../../../components/Layout';
import PageHeader from '../../../components/PageHeader';
import SchedulingEmptyState from '../../../components/scheduling/SchedulingEmptyState';
import SchedulingModuleNav from '../../../components/scheduling/SchedulingModuleNav';
import { useLanguage } from '../../../i18n';

export default function EscalaDepartamentoPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const departmentId =
    typeof router.query.id === 'string' ? router.query.id : undefined;

  return (
    <AuthGuard>
      <Layout>
        <Container size="lg" py="md">
          <PageHeader
            title={t.scheduling.departmentTitle}
            description={t.scheduling.departmentDescription}
          />
          <SchedulingModuleNav departmentId={departmentId} />
          <SchedulingEmptyState
            title={t.scheduling.emptyTitle}
            description={t.scheduling.emptyDescription}
          />
        </Container>
      </Layout>
    </AuthGuard>
  );
}
