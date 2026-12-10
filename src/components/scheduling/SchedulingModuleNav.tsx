import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Box, Group, Text } from '@mantine/core';
import {
  IconBuildingChurch,
  IconCalendarEvent,
  IconHistory,
  IconSpeakerphone,
  IconUsers,
} from '@tabler/icons-react';
import { useLanguage } from '../../i18n';

interface SchedulingModuleNavProps {
  departmentId?: number | string | null;
}

/**
 * Navegação do módulo: abas no desktop e barra inferior no mobile.
 * Rótulos textuais e alvos de 48 px; a página atual é marcada por aria-current.
 */
export default function SchedulingModuleNav({
  departmentId,
}: SchedulingModuleNavProps) {
  const { t } = useLanguage();
  const router = useRouter();

  const items = [
    {
      href: '/escalas',
      label: t.scheduling.churchTab,
      icon: IconBuildingChurch,
    },
    ...(departmentId
      ? [
          {
            href: `/escalas/departamento/${departmentId}`,
            label: t.scheduling.departmentTab,
            icon: IconUsers,
          },
        ]
      : []),
    {
      href: '/escalas/minhas',
      label: t.scheduling.mySchedules,
      icon: IconCalendarEvent,
    },
    {
      href: '/escalas/avisos',
      label: t.scheduling.notices,
      icon: IconSpeakerphone,
    },
    {
      href: '/escalas/historico',
      label: t.scheduling.history,
      icon: IconHistory,
    },
  ];

  const isActive = (href: string) =>
    href === '/escalas'
      ? router.pathname === '/escalas'
      : router.pathname.startsWith(href);

  const renderItem = (
    item: (typeof items)[number],
    mobile: boolean,
  ) => {
    const active = isActive(item.href);
    const Icon = item.icon;
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? 'page' : undefined}
        style={{
          display: 'flex',
          flexDirection: mobile ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          minHeight: 48,
          minWidth: mobile ? 56 : undefined,
          padding: mobile ? '6px 8px' : '8px 14px',
          borderRadius: 'var(--mantine-radius-md)',
          textDecoration: 'none',
          color: active
            ? 'var(--mantine-primary-color-filled)'
            : 'var(--mantine-color-dimmed)',
          backgroundColor: active
            ? 'var(--mantine-primary-color-light)'
            : 'transparent',
          fontWeight: active ? 600 : 400,
        }}
      >
        <Icon size={20} aria-hidden="true" />
        <Text size={mobile ? 'xs' : 'sm'} component="span">
          {item.label}
        </Text>
      </Link>
    );
  };

  return (
    <>
      <Box component="nav" aria-label={t.scheduling.moduleNav} visibleFrom="sm">
        <Group gap="xs" wrap="wrap">
          {items.map((item) => renderItem(item, false))}
        </Group>
      </Box>
      <Box
        component="nav"
        aria-label={t.scheduling.moduleNav}
        hiddenFrom="sm"
        style={{
          position: 'sticky',
          bottom: 0,
          zIndex: 10,
          backgroundColor: 'var(--mantine-color-body)',
          borderTop: '1px solid var(--mantine-color-default-border)',
        }}
      >
        <Group gap={0} justify="space-around" wrap="nowrap">
          {items.map((item) => renderItem(item, true))}
        </Group>
      </Box>
    </>
  );
}
