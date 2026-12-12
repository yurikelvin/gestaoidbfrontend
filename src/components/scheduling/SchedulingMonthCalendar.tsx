import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Button,
  Group,
  Stack,
  Text,
  UnstyledButton,
} from '@mantine/core';
import {
  IconChevronLeft,
  IconChevronRight,
} from '@tabler/icons-react';
import { useLanguage } from '../../i18n';
import type { SchedulingActivity } from '../../types/scheduling';
import {
  formatActivityDate,
  formatMonthLabel,
  monthParts,
  shiftMonth,
} from '../../utils/schedulingFormat';
import ActivityStatusBadge from './ActivityStatusBadge';
import SchedulingEmptyState from './SchedulingEmptyState';
import { StatusIcon, statusCssColor } from './statusVisuals';

interface SchedulingMonthCalendarProps {
  month: string;
  activities: SchedulingActivity[];
  onMonthChange?: (month: string) => void;
  today?: Date;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function toLocalIso(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function defaultSelectedDate(
  month: string,
  activities: SchedulingActivity[],
  todayIso: string,
): string {
  // No mês corrente, abre no dia de hoje; nos demais, na primeira atividade.
  if (todayIso.startsWith(month)) return todayIso;
  const firstActivity = activities.find((activity) =>
    activity.date.startsWith(month),
  );
  if (firstActivity) return firstActivity.date;
  return `${month}-01`;
}

/**
 * Calendário mensal alternativo à lista por exceção. No desktop, chips com
 * título e situação; no celular, marcadores por dia e a lista do dia
 * selecionado. Não há rolagem horizontal e o estado nunca depende só de cor.
 */
export default function SchedulingMonthCalendar({
  month,
  activities,
  onMonthChange,
  today,
}: SchedulingMonthCalendarProps) {
  const { t } = useLanguage();
  const statusLabels = {
    READY: t.scheduling.statusReady,
    OPEN_SLOTS: t.scheduling.statusOpenSlots,
    PENDING_CONFIRMATION: t.scheduling.statusPendingConfirmation,
    NO_SCALE: t.scheduling.statusNoScale,
    CANCELLED: t.scheduling.statusCancelled,
  };
  const todayDate = today ?? new Date();
  const todayIso = toLocalIso(todayDate);
  const [selectedDate, setSelectedDate] = useState(() =>
    defaultSelectedDate(month, activities, todayIso),
  );
  const selectedDayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedDate(defaultSelectedDate(month, activities, todayIso));
  }, [month, activities, todayIso]);

  const { year, monthIndex } = monthParts(month);
  const monthName = t.scheduling.monthNames[monthIndex];
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const leadingBlanks = new Date(year, monthIndex, 1).getDay();
  const cells: Array<number | null> = [
    ...Array(leadingBlanks).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const activitiesByDate = useMemo(() => {
    const grouped = new Map<string, SchedulingActivity[]>();
    activities.forEach((activity) => {
      const list = grouped.get(activity.date) ?? [];
      list.push(activity);
      grouped.set(activity.date, list);
    });
    return grouped;
  }, [activities]);

  const selectedActivities = activitiesByDate.get(selectedDate) ?? [];

  const selectDay = (dateIso: string) => {
    setSelectedDate(dateIso);
    // Leva a pessoa diretamente à lista do dia escolhido: no celular a
    // lista fica abaixo da grade e antes o clique não dava retorno visível.
    window.requestAnimationFrame(() => {
      const region = selectedDayRef.current;
      if (!region) return;
      if (typeof region.scrollIntoView === 'function') {
        region.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (typeof region.focus === 'function') {
        region.focus({ preventScroll: true });
      }
    });
  };

  const changeMonth = (delta: number) => {
    onMonthChange?.(shiftMonth(month, delta));
  };

  const goToday = () => {
    const targetMonth = `${todayDate.getFullYear()}-${pad(
      todayDate.getMonth() + 1,
    )}`;
    onMonthChange?.(targetMonth);
    selectDay(todayIso);
  };

  return (
    <Stack gap="sm">
      <style>{`
        .scheduling-calendar-chips { display: none; }
        .scheduling-calendar-dots { display: flex; }
        @media (min-width: 48em) {
          .scheduling-calendar-chips { display: grid; }
          .scheduling-calendar-dots { display: none; }
        }
      `}</style>

      <Group justify="space-between" align="center" wrap="wrap" gap="xs">
        <Text fw={600} size="sm">
          {formatMonthLabel(month, t.scheduling.monthNames)}
        </Text>
        <Group gap={4} wrap="nowrap">
          <Button
            variant="light"
            size="sm"
            style={{ minHeight: 48, minWidth: 48 }}
            aria-label={t.scheduling.calendarPreviousMonth}
            onClick={() => changeMonth(-1)}
            px={8}
          >
            <IconChevronLeft size={20} aria-hidden="true" />
          </Button>
          <Button
            variant="light"
            size="sm"
            style={{ minHeight: 48 }}
            onClick={goToday}
          >
            {t.scheduling.calendarToday}
          </Button>
          <Button
            variant="light"
            size="sm"
            style={{ minHeight: 48, minWidth: 48 }}
            aria-label={t.scheduling.calendarNextMonth}
            onClick={() => changeMonth(1)}
            px={8}
          >
            <IconChevronRight size={20} aria-hidden="true" />
          </Button>
        </Group>
      </Group>

      {activities.length === 0 ? (
        <SchedulingEmptyState
          title={t.scheduling.calendarEmptyTitle}
          description={t.scheduling.calendarEmptyDescription}
        />
      ) : (
        <>
          <Box
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
              gap: 4,
            }}
            aria-hidden="true"
          >
            {t.scheduling.weekdayShort.map((weekday) => (
              <Text key={weekday} size="xs" fw={600} ta="center" c="dimmed">
                {weekday}
              </Text>
            ))}
          </Box>

          <Box
            data-testid="month-calendar-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
              gap: 4,
              overflowX: 'hidden',
            }}
          >
            {cells.map((day, index) => {
              if (day === null) {
                return (
                  <Box
                    key={`blank-${index}`}
                    aria-hidden="true"
                    style={{ minHeight: 64 }}
                  />
                );
              }
              const dateIso = `${year}-${pad(monthIndex + 1)}-${pad(day)}`;
              const dayActivities = activitiesByDate.get(dateIso) ?? [];
              const count = dayActivities.length;
              const isSelected = selectedDate === dateIso;
              const isToday = todayIso === dateIso;
              const weekday = t.scheduling.weekdayShort[
                new Date(year, monthIndex, day).getDay()
              ];
              const countLabel = `${count} ${
                count === 1
                  ? t.scheduling.calendarActivitySingular
                  : t.scheduling.calendarActivityPlural
              }`;
              const statusSummary = [
                ...new Set(
                  dayActivities.map(
                    (activity) => statusLabels[activity.status],
                  ),
                ),
              ].join(', ');
              return (
                <UnstyledButton
                  key={dateIso}
                  type="button"
                  onClick={() => selectDay(dateIso)}
                  aria-pressed={isSelected}
                  aria-current={isToday ? 'date' : undefined}
                  aria-label={`${weekday}, ${day} de ${monthName} de ${year} · ${countLabel}${
                    statusSummary ? ` · ${statusSummary}` : ''
                  }`}
                  style={{
                    minWidth: 0,
                    width: '100%',
                    minHeight: 64,
                    padding: 3,
                    borderRadius: 'var(--mantine-radius-sm)',
                    border: isToday
                      ? '2px solid var(--mantine-primary-color-filled)'
                      : '1px solid var(--mantine-color-default-border)',
                    backgroundColor: isSelected
                      ? 'var(--mantine-primary-color-light)'
                      : 'var(--mantine-color-body)',
                    color: 'var(--mantine-color-text)',
                    textAlign: 'left',
                  }}
                >
                  <Group justify="space-between" gap={4} wrap="nowrap">
                    <Text size="sm" fw={isSelected || isToday ? 700 : 500}>
                      {day}
                    </Text>
                    <Box
                      className="scheduling-calendar-dots"
                      aria-hidden="true"
                      style={{ gap: 3 }}
                    >
                      {dayActivities.slice(0, 3).map((activity) => (
                        <Box
                          key={activity.id}
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor:
                              statusCssColor[activity.status]
                              ?? 'var(--mantine-color-gray-6)',
                          }}
                        />
                      ))}
                    </Box>
                  </Group>

                  <Box
                    className="scheduling-calendar-chips"
                    style={{ gap: 2, gridTemplateColumns: '1fr' }}
                  >
                    {dayActivities.slice(0, 2).map((activity) => (
                      <Box
                        key={activity.id}
                        aria-label={`${activity.title} · ${activity.status_label}`}
                        style={{
                          display: 'block',
                          minHeight: 28,
                          padding: '2px 4px',
                          borderRadius: 4,
                          borderLeft: `3px solid ${
                            statusCssColor[activity.status]
                            ?? 'var(--mantine-color-gray-6)'
                          }`,
                          backgroundColor:
                            'var(--mantine-color-default-hover)',
                          color: 'var(--mantine-color-text)',
                          overflow: 'hidden',
                        }}
                      >
                        <Group gap={3} wrap="nowrap">
                          <StatusIcon status={activity.status} size={11} />
                          <Text size="xs" truncate>
                            {activity.start_time
                              ? `${activity.start_time.slice(0, 5)} `
                              : ''}
                            {activity.title}
                          </Text>
                        </Group>
                      </Box>
                    ))}
                    {dayActivities.length > 2 ? (
                      <Text size="xs" c="dimmed">
                        +{dayActivities.length - 2}
                      </Text>
                    ) : null}
                  </Box>
                </UnstyledButton>
              );
            })}
          </Box>

          <Group
            gap="md"
            wrap="wrap"
            data-testid="calendar-legend"
            aria-label={t.scheduling.calendarLegend}
          >
            {(
              [
                'READY',
                'OPEN_SLOTS',
                'PENDING_CONFIRMATION',
                'NO_SCALE',
              ] as const
            ).map((status) => (
              <Group key={status} gap={4} wrap="nowrap">
                <StatusIcon status={status} size={12} />
                <Text size="xs" c="dimmed">
                  {statusLabels[status]}
                </Text>
              </Group>
            ))}
          </Group>

          <Box
            ref={selectedDayRef}
            role="region"
            aria-label={t.scheduling.calendarSelectedDay}
            tabIndex={-1}
            style={{ scrollMarginTop: 16 }}
          >
            <Text fw={600} size="sm" mb={6}>
              {t.scheduling.calendarSelectedDay}
              {' · '}
              {formatActivityDate(
                selectedDate,
                null,
                t.scheduling.weekdayShort,
              )}
            </Text>
            {selectedActivities.length === 0 ? (
              <Text size="sm" c="dimmed">
                {t.scheduling.calendarNoActivitiesDay}
              </Text>
            ) : (
              <Stack gap="xs">
                {selectedActivities.map((activity) => (
                  <Group
                    key={activity.id}
                    justify="space-between"
                    align="flex-start"
                    wrap="nowrap"
                    style={{
                      padding: 8,
                      borderRadius: 'var(--mantine-radius-sm)',
                      border:
                        '1px solid var(--mantine-color-default-border)',
                    }}
                  >
                    <Stack gap={2} style={{ minWidth: 0 }}>
                      <Text fw={600} size="sm">
                        {activity.title}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {activity.start_time
                          ? activity.start_time.slice(0, 5)
                          : '—'}
                      </Text>
                      {activity.attention.slice(0, 1).map((item) => (
                        <Text key={item} size="xs" c="dimmed">
                          {item}
                        </Text>
                      ))}
                    </Stack>
                    <Stack gap={4} align="flex-end">
                      <ActivityStatusBadge status={activity.status} size="sm" />
                      <Link
                        href={`/escalas/atividade/${activity.id}`}
                        style={{
                          minHeight: 48,
                          display: 'inline-flex',
                          alignItems: 'center',
                          color: 'var(--mantine-color-blue-light-color)',
                          fontWeight: 600,
                        }}
                      >
                        {activity.requires_scale
                          ? t.scheduling.serviceCardOpen
                          : t.scheduling.serviceCardOpenActivity}
                      </Link>
                    </Stack>
                  </Group>
                ))}
              </Stack>
            )}
          </Box>
        </>
      )}
    </Stack>
  );
}
