import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Alert,
  Anchor,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Container,
  Group,
  Loader,
  Stack,
  Text,
} from '@mantine/core';
import {
  IconArrowLeft,
  IconBan,
  IconCheck,
  IconClock,
  IconRefresh,
  IconUserPlus,
  IconUserX,
} from '@tabler/icons-react';
import AuthGuard from '../../../components/AuthGuard';
import Layout from '../../../components/Layout';
import PageHeader from '../../../components/PageHeader';
import ActivityStatusBadge from '../../../components/scheduling/ActivityStatusBadge';
import SchedulingModuleNav from '../../../components/scheduling/SchedulingModuleNav';
import ServiceRoleList from '../../../components/scheduling/ServiceRoleList';
import { schedulingApi } from '../../../api/scheduling';
import { useLanguage } from '../../../i18n';
import type {
  SchedulingActivityDetail,
  SchedulingParticipationStatus,
} from '../../../types/scheduling';
import {
  formatActivityDate,
  formatVacancyCount,
} from '../../../utils/schedulingFormat';

const PARTICIPATION_BADGE: Record<
  SchedulingParticipationStatus,
  { color: string; icon: React.ReactNode }
> = {
  PENDING: {
    color: 'yellow',
    icon: <IconClock size={12} aria-hidden="true" />,
  },
  CONFIRMED: {
    color: 'green',
    icon: <IconCheck size={12} aria-hidden="true" />,
  },
  DECLINED: {
    color: 'red',
    icon: <IconBan size={12} aria-hidden="true" />,
  },
  ABSENCE_NOTICED: {
    color: 'orange',
    icon: <IconUserX size={12} aria-hidden="true" />,
  },
  SUBSTITUTED: {
    color: 'gray',
    icon: <IconArrowLeft size={12} aria-hidden="true" />,
  },
};

export default function EscalaAtividadePage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [activity, setActivity] = useState<SchedulingActivityDetail | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const id = Number(router.query.id);

  useEffect(() => {
    if (!Number.isFinite(id) || id <= 0) {
      setLoading(false);
      setError(true);
      return undefined;
    }
    let active = true;
    setLoading(true);
    setError(false);
    schedulingApi
      .getActivity(id)
      .then((data) => {
        if (active) setActivity(data);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, reloadKey]);

  const description = activity
    ? formatActivityDate(
        activity.date,
        activity.start_time,
        t.scheduling.weekdayShort,
        { withYear: true },
      )
    : t.scheduling.activityDescription;
  const orderedDepartments = activity
    ? [
        ...activity.departments.filter(
          (department) =>
            department.status === 'OPEN_SLOTS'
            || department.status === 'PENDING_CONFIRMATION',
        ),
        ...activity.departments.filter(
          (department) =>
            department.status !== 'OPEN_SLOTS'
            && department.status !== 'PENDING_CONFIRMATION',
        ),
      ]
    : [];

  return (
    <AuthGuard>
      <Layout>
        <Container size="lg" py="md">
          <PageHeader
            title={activity?.title ?? t.scheduling.activityTitle}
            description={description}
          >
            <Anchor
              component={Link}
              href="/escalas"
              style={{
                minHeight: 48,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <IconArrowLeft size={16} aria-hidden="true" />
              {t.scheduling.backToMonth}
            </Anchor>
          </PageHeader>

          <SchedulingModuleNav />

          <Stack gap="md" mt="md">
            {loading ? (
              <Stack align="center" py="xl" gap="sm" role="status">
                <Loader size="lg" />
                <Text size="sm" c="dimmed">
                  {t.scheduling.activityLoading}
                </Text>
              </Stack>
            ) : null}

            {!loading && error ? (
              <Alert color="red" title={t.scheduling.activityLoadError}>
                <Button
                  variant="light"
                  leftSection={<IconRefresh size={16} aria-hidden="true" />}
                  onClick={() => setReloadKey((value) => value + 1)}
                  style={{ minHeight: 48 }}
                >
                  {t.scheduling.retry}
                </Button>
              </Alert>
            ) : null}

            {!loading && !error && activity ? (
              <>
                <Group gap="xs">
                  <ActivityStatusBadge status={activity.status} />
                  {activity.scale ? (
                    <Badge variant="light" color="gray" size="lg">
                      {t.scheduling.scaleLabel}: {t.scheduling.exportVersion}{' '}
                      {activity.scale.version} · {activity.scale.status_label}
                    </Badge>
                  ) : null}
                </Group>

                <Card withBorder radius="md" padding="md">
                  <Stack gap={6}>
                    <Text size="sm" fw={600}>
                      {activity.category}
                    </Text>
                    {activity.location ? (
                      <Text size="sm">{activity.location}</Text>
                    ) : null}
                    <Text size="sm" c="dimmed">
                      {activity.description || t.scheduling.noDescription}
                    </Text>
                  </Stack>
                </Card>

                {orderedDepartments.map((department) => (
                  <Card
                    key={department.id}
                    withBorder
                    radius="md"
                    padding="md"
                  >
                    <Stack gap="sm">
                      <Text size="md" fw={700} component="h3">
                        {department.name}
                      </Text>

                      {department.positions.length === 0 ? (
                        <Text size="sm" c="dimmed">
                          {t.scheduling.noPositions}
                        </Text>
                      ) : (
                        department.positions.map((position) => (
                          <Stack key={position.id} gap={4}>
                            <Group gap={6} align="baseline">
                              <Text size="sm" fw={600}>
                                {position.function}
                              </Text>
                              <Text size="xs" c="dimmed">
                                {formatVacancyCount(position.required, {
                                  one: t.scheduling.positionVacancyOne,
                                  many: t.scheduling.positionVacancyMany,
                                })}
                              </Text>
                            </Group>
                            {position.team ? (
                              <Text size="xs" c="dimmed">
                                {position.team}
                              </Text>
                            ) : null}
                            {position.people.map((person) => {
                              const config =
                                PARTICIPATION_BADGE[person.status];
                              return (
                                <Group
                                  key={person.participation}
                                  justify="space-between"
                                  wrap="nowrap"
                                  gap="xs"
                                >
                                  <Group gap="xs" wrap="nowrap">
                                    <Avatar
                                      src={person.photo_url ?? undefined}
                                      name={person.name}
                                      alt=""
                                      size={36}
                                      radius="xl"
                                      aria-hidden="true"
                                      data-testid={`avatar-${person.participation}`}
                                    />
                                    <Text size="sm">{person.name}</Text>
                                  </Group>
                                  <Badge
                                    color={config.color}
                                    variant="light"
                                    size="sm"
                                    leftSection={config.icon}
                                  >
                                    {person.status_label}
                                  </Badge>
                                </Group>
                              );
                            })}
                            {Array.from({
                              length: Math.max(
                                position.required - position.filled,
                                0,
                              ),
                            }).map((_, index) => (
                              <Group
                                key={`open-${position.id}-${index}`}
                                gap="xs"
                                wrap="nowrap"
                              >
                                <Box
                                  style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: '50%',
                                    border:
                                      '1px dashed '
                                      + 'var(--mantine-color-default-border)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--mantine-color-dimmed)',
                                    flexShrink: 0,
                                  }}
                                >
                                  <IconUserPlus
                                    size={16}
                                    aria-hidden="true"
                                  />
                                </Box>
                                <Text size="sm" c="dimmed">
                                  {t.scheduling.positionOpenSlot}
                                </Text>
                              </Group>
                            ))}
                          </Stack>
                        ))
                      )}
                    </Stack>
                  </Card>
                ))}

                {activity.service_roles.length > 0 ? (
                  <Card withBorder radius="md" padding="md">
                    <Stack gap="sm">
                      <Text fw={600} component="h3">
                        {t.scheduling.serviceRolesLabel}
                      </Text>
                      <ServiceRoleList
                        roles={activity.service_roles}
                        withBorder={false}
                      />
                    </Stack>
                  </Card>
                ) : null}
              </>
            ) : null}
          </Stack>
        </Container>
      </Layout>
    </AuthGuard>
  );
}
