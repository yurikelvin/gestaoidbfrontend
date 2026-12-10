// Fixtures 100% anonimizadas para testes do módulo de escalas.
// Nenhum nome, telefone, e-mail ou foto real de fiel.
import type {
  SchedulingActivity,
  SchedulingCollaborator,
  SchedulingDepartment,
  SchedulingOverview,
  SchedulingParticipation,
} from '../types/scheduling';

export const schedulingActivityFixture: SchedulingActivity = {
  id: 101,
  date: '2026-12-13',
  start_time: '18:30',
  end_time: '20:30',
  title: 'Culto da Noite Fictício',
  category: 'CULTO',
  requires_scale: true,
  status: 'READY',
  status_label: 'Tudo pronto',
  coverage: { required: 2, filled: 2, confirmed: 2, pending_confirmation: 0 },
  departments: [
    {
      id: 1,
      name: 'Mídia Fictícia',
      required: 2,
      filled: 2,
      confirmed: 2,
      status: 'READY',
    },
  ],
  attention: [],
  updated_at: '2026-12-10T21:00:00Z',
};

export const schedulingOverviewFixture: SchedulingOverview = {
  month: '2026-12',
  scope: { type: 'church', department: null },
  version: 3,
  updated_at: '2026-12-10T21:00:00Z',
  summary: { activities: 1, attention: 0, ready: 1 },
  activities: [schedulingActivityFixture],
};

export const schedulingDepartmentFixture: SchedulingDepartment = {
  id: 1,
  name: 'Mídia Fictícia',
  color: '#228be6',
  active: true,
  planning_period: 'FORTNIGHT',
  confirmation_required: true,
  substitution_approval_required: true,
};

export const schedulingCollaboratorFixture: SchedulingCollaborator = {
  id: 7,
  department: 1,
  member: 42,
  name: 'Pessoa Fictícia',
  source: 'MEMBER',
  has_account: true,
  is_active: true,
  photo_url: null,
  functions: [{ function: 10, is_primary: true }],
};

export const schedulingParticipationFixture: SchedulingParticipation = {
  id: 55,
  scale: 9,
  scale_section: 3,
  position: 4,
  collaborator: 7,
  collaborator_name: 'Pessoa Fictícia',
  collaborator_photo: null,
  function_name: 'Fotografia',
  status: 'PENDING',
  source: 'APP',
  confirmed_by: null,
  confirmed_at: null,
  notes: '',
};
