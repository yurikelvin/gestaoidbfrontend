// Tipos do módulo de escalas.
// Espelham specs/005-gestao-escalas/contracts/scheduling-api.md. Datas em
// YYYY-MM-DD, meses em YYYY-MM e timestamps em ISO-8601 UTC.

export type SchedulingScopeType = 'church' | 'department';
export type SchedulingScopeParam = 'church' | `department:${number}`;
export type SchedulingExportFormat = 'cards' | 'matrix';

export type SchedulingActivityStatus =
  | 'READY'
  | 'OPEN_SLOTS'
  | 'PENDING_CONFIRMATION'
  | 'NO_SCALE'
  | 'CANCELLED';

export type SchedulingPlanningPeriod = 'WEEK' | 'FORTNIGHT' | 'MONTH';
export type SchedulingActivitySource = 'CALENDAR' | 'AVULSA';
export type SchedulingActivityLifecycle = 'ACTIVE' | 'CANCELLED';
export type SchedulingScaleStatus = 'DRAFT' | 'PUBLISHED';
export type SchedulingDepartmentRole = 'LEADER' | 'COORDINATOR' | 'SECRETARIAT';
export type SchedulingCollaboratorSource = 'MEMBER' | 'MANUAL';
export type SchedulingParticipationStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'DECLINED'
  | 'ABSENCE_NOTICED'
  | 'SUBSTITUTED';
export type SchedulingParticipationSource = 'APP' | 'LEADER';
export type SchedulingAbsenceStatus = 'OPEN' | 'ACKNOWLEDGED' | 'CLOSED';
export type SchedulingCoverageStatus =
  | 'OPEN'
  | 'INVITED'
  | 'ACCEPTED'
  | 'APPROVED'
  | 'SUBSTITUTED'
  | 'NO_REPLACEMENT'
  | 'CANCELLED';
export type SchedulingInviteStatus =
  | 'PENDING'
  | 'ACCEPTED'
  | 'DECLINED'
  | 'EXPIRED';
export type SchedulingExportScope = 'CHURCH' | 'DEPARTMENT';
export type SchedulingPositionDisplayState =
  | 'OPEN'
  | 'ASSIGNED'
  | 'PENDING'
  | 'CONFIRMED';
export type SchedulingServiceRoleTargetType =
  | 'MEMBER'
  | 'TEAM'
  | 'DEPARTMENT'
  | 'MANUAL';

export interface SchedulingServiceRoleView {
  id: number;
  name: string;
  person: string;
  target_type?: SchedulingServiceRoleTargetType;
  department_name?: string;
  assigned_member_name?: string;
}

export interface SchedulingScope {
  type: SchedulingScopeType;
  department: number | null;
  department_name?: string | null;
}

export interface SchedulingCoverageSummary {
  required: number;
  filled: number;
  confirmed: number;
  pending_confirmation: number;
}

export interface SchedulingPositionPerson {
  name: string;
  status: SchedulingParticipationStatus;
  status_label: string;
  display_state: SchedulingPositionDisplayState | '';
  display_state_label: string;
}

export interface SchedulingDepartmentPosition {
  id: number;
  function: string;
  team: string;
  required: number;
  filled: number;
  state: SchedulingPositionDisplayState;
  state_label: string;
  people: SchedulingPositionPerson[];
}

export interface SchedulingDepartmentCoverage {
  id: number;
  name: string;
  required: number;
  filled: number;
  confirmed: number;
  pending_confirmation: number;
  status: SchedulingActivityStatus;
  attention_details: string[];
  positions: SchedulingDepartmentPosition[];
}

export interface SchedulingActivity {
  id: number;
  date: string;
  start_time: string | null;
  end_time: string | null;
  title: string;
  category: string;
  requires_scale: boolean;
  status: SchedulingActivityStatus;
  status_label: string;
  coverage: SchedulingCoverageSummary;
  departments: SchedulingDepartmentCoverage[];
  service_roles?: SchedulingServiceRoleView[];
  attention: string[];
  updated_at: string;
  location?: string;
  description?: string;
  source?: SchedulingActivitySource;
  lifecycle?: SchedulingActivityLifecycle;
  duplicate_warning?: SchedulingDuplicateWarning | null;
}

export interface SchedulingDuplicateWarning {
  code: string;
  detail: string;
  activity_id?: number;
}

export interface SchedulingOverview {
  month: string;
  scope: SchedulingScope;
  version: number;
  updated_at: string | null;
  summary: {
    activities: number;
    attention: number;
    ready: number;
  };
  activities: SchedulingActivity[];
}

export interface SchedulingDepartment {
  id: number;
  name: string;
  color: string;
  active: boolean;
  planning_period: SchedulingPlanningPeriod;
  confirmation_required: boolean;
  substitution_approval_required: boolean;
  teams_count?: number;
  collaborators_count?: number;
  sector?: number | null;
  ministry_areas?: number[];
}

export interface SchedulingTeam {
  id: number;
  department: number;
  name: string;
  is_active: boolean;
  sort_order: number;
}

export interface SchedulingDepartmentFunction {
  id: number;
  department: number;
  team: number | null;
  name: string;
  requires_competency: boolean;
  is_active: boolean;
  sort_order: number;
}

export interface SchedulingCollaboratorFunction {
  id?: number;
  function: number;
  is_primary?: boolean;
  is_active?: boolean;
  notes?: string;
}

export interface SchedulingCollaborator {
  id: number;
  department: number;
  member: number | null;
  name?: string;
  manual_name?: string;
  manual_phone?: string;
  source: SchedulingCollaboratorSource;
  has_account?: boolean;
  is_active: boolean;
  photo_url?: string | null;
  functions?: SchedulingCollaboratorFunction[];
}

export interface SchedulingPosition {
  id?: number;
  department: number;
  function: number;
  team: number | null;
  required_count: number;
  sort_order?: number;
  notes?: string;
}

export interface SchedulingServiceRole {
  id?: number;
  name: string;
  sort_order?: number;
  member: number | null;
  team: number | null;
  manual_name?: string;
  notes?: string;
}

export interface SchedulingParticipation {
  id: number;
  scale: number;
  scale_section: number;
  position: number;
  collaborator: number;
  collaborator_name?: string;
  collaborator_photo?: string | null;
  function_name?: string;
  team_name?: string;
  status: SchedulingParticipationStatus;
  source: SchedulingParticipationSource;
  confirmed_by?: number | null;
  confirmed_at?: string | null;
  notes?: string;
}

export interface SchedulingScaleSection {
  id: number;
  department: number;
  department_name?: string;
  notes?: string;
  positions: SchedulingPosition[];
  participations: SchedulingParticipation[];
}

export interface SchedulingScale {
  id: number;
  activity: number;
  status: SchedulingScaleStatus;
  version: number;
  published_at: string | null;
  updated_at: string;
  sections: SchedulingScaleSection[];
  service_roles: SchedulingServiceRole[];
}

export interface SchedulingScalePayload {
  departments: Array<{
    department: number;
    positions: Array<{
      function: number;
      team: number | null;
      required_count: number;
    }>;
  }>;
  service_roles: Array<{
    name: string;
    member?: number | null;
    team?: number | null;
    manual_name?: string;
  }>;
  notes?: string;
}

export interface SchedulingAbsenceNotice {
  id: number;
  participation: number;
  requested_by: number | null;
  reason_visibility: 'DEPARTMENT_PASTOR' | 'DEPARTMENT_PASTOR_ADMIN';
  status: SchedulingAbsenceStatus;
  owner: number | null;
  deadline: string | null;
  acknowledged_at: string | null;
  closed_at: string | null;
  /** Presente apenas para quem pode ver o motivo. */
  reason_text?: string;
}

export interface SchedulingCoverageInvite {
  id: number;
  coverage: number;
  collaborator: number;
  collaborator_name?: string;
  status: SchedulingInviteStatus;
  invited_at: string;
  responded_at: string | null;
}

export interface SchedulingCoverage {
  id: number;
  absence_notice: number;
  status: SchedulingCoverageStatus;
  original_participation: number;
  substitute_participation: number | null;
  substitute_collaborator: number | null;
  approved_by: number | null;
  approved_at: string | null;
  closed_at: string | null;
  close_reason: string;
  notes: string;
  invites?: SchedulingCoverageInvite[];
}

export interface SchedulingAlert {
  type: string;
  title: string;
  detail?: string;
  activity_id?: number;
  participation_id?: number;
  absence_notice_id?: number;
  coverage_id?: number;
  seen?: boolean;
}

export interface SchedulingAlertsResponse {
  generated_at: string;
  alerts: SchedulingAlert[];
}

export interface SchedulingPdfColumn {
  key: string;
  label: string;
  visible: boolean;
  order: number;
}

export interface SchedulingExportPosition {
  function: string;
  team: string;
  state: SchedulingPositionDisplayState;
  state_label: string;
  line: string;
  people: SchedulingPositionPerson[];
}

export interface SchedulingExportDepartment {
  id: number;
  name: string;
  positions: SchedulingExportPosition[];
}

export type SchedulingExportServiceRole = SchedulingServiceRoleView;

export interface SchedulingExportActivity {
  id: number;
  date: string;
  date_label: string;
  time_label: string;
  title: string;
  category: string;
  requires_scale: boolean;
  status: SchedulingActivityStatus;
  status_label: string;
  departments: SchedulingExportDepartment[];
  service_roles: SchedulingExportServiceRole[];
}

export interface SchedulingExportPreview {
  month: string;
  scope: SchedulingScope;
  version: number;
  updated_at: string | null;
  columns: SchedulingPdfColumn[];
  logo_url: string | null;
  church_name: string;
  verse: string;
  verse_reference: string;
  verse_translation: string;
  footer_message: string;
  contact_text: string;
  official_url: string;
  qr_url: string;
  activities: SchedulingExportActivity[];
}

export interface SchedulingExportText {
  text: string;
  version: number;
  updated_at: string | null;
  official_url: string;
}

export interface SchedulingParticipationPerson {
  participation: number;
  name: string;
  photo_url: string | null;
  status: SchedulingParticipationStatus;
  status_label: string;
  source: SchedulingParticipationSource;
}

export interface SchedulingActivityPositionDetail {
  id: number;
  function: string;
  team: string;
  required: number;
  filled: number;
  confirmed: number;
  state: SchedulingPositionDisplayState;
  state_label: string;
  people: SchedulingParticipationPerson[];
}

export interface SchedulingActivityDepartmentDetail {
  id: number;
  name: string;
  required: number;
  filled: number;
  confirmed: number;
  pending_confirmation: number;
  status: SchedulingActivityStatus;
  status_label: string;
  attention: string[];
  attention_details: string[];
  positions: SchedulingActivityPositionDetail[];
}

export interface SchedulingActivityScaleInfo {
  id: number;
  status: SchedulingScaleStatus;
  status_label: string;
  version: number;
  published_at: string | null;
  updated_at: string | null;
}

export interface SchedulingActivityDetail {
  id: number;
  date: string;
  start_time: string | null;
  end_time: string | null;
  title: string;
  category: string;
  location: string;
  description: string;
  requires_scale: boolean;
  source: SchedulingActivitySource;
  lifecycle: SchedulingActivityLifecycle;
  status: SchedulingActivityStatus;
  status_label: string;
  coverage: SchedulingCoverageSummary;
  departments: SchedulingActivityDepartmentDetail[];
  service_roles: SchedulingServiceRoleView[];
  scale: SchedulingActivityScaleInfo | null;
  attention: string[];
  updated_at: string | null;
}

export interface SchedulingCreatedActivity extends SchedulingActivityDetail {
  duplicate_warning: SchedulingDuplicateWarning | null;
}

export interface SchedulingLegacyAssignment {
  id: number;
  ministry_name: string;
  role_name: string;
  user_name: string;
  status: string;
  notes: string;
}

export interface SchedulingLegacyScale {
  id: number;
  date: string;
  time: string | null;
  theme: string;
  is_published: boolean;
  created_by_name: string;
  imported_at: string;
  assignments: SchedulingLegacyAssignment[];
}

export interface SchedulingSettings {
  pdf_columns: SchedulingPdfColumn[];
  verse: string;
  verse_reference: string;
  verse_translation: string;
  footer_message: string;
  contact_text: string;
  confirmation_required_default: boolean;
  substitution_approval_required_default: boolean;
  allow_admin_technician_reason_access: boolean;
  updated_at?: string;
}

export interface SchedulingErrorPayload {
  code: string;
  detail: string;
}

export interface SchedulingPaginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export type SchedulingList<T> = T[] | SchedulingPaginated<T>;

export interface SchedulingHealth {
  status: string;
  module: string;
}

export interface SchedulingActivityPayload {
  date: string;
  start_time?: string | null;
  end_time?: string | null;
  title: string;
  category?: string;
  location?: string;
  description?: string;
  requires_scale?: boolean;
  departments?: number[];
}

export interface SchedulingDepartmentPayload {
  name?: string;
  color?: string;
  sector?: number | null;
  planning_period?: SchedulingPlanningPeriod;
  confirmation_required?: boolean;
  substitution_approval_required?: boolean;
  ministry_areas?: number[];
}

export interface SchedulingCollaboratorPayload {
  member?: number | null;
  manual_name?: string;
  manual_phone?: string;
  is_active?: boolean;
  functions?: Array<{ function: number; is_primary?: boolean }>;
}

export interface SchedulingImportPreview {
  active_members: number;
  with_account: number;
  without_account: number;
  already_linked: number;
  suggested: Array<{
    member_id: number;
    name: string;
    has_account: boolean;
    suggested_function: number | null;
  }>;
}

export interface SchedulingImportCommitPayload {
  member_ids: number[];
  functions_by_member?: Record<string, number[] | number>;
}

export interface SchedulingImportResult {
  created: number;
  skipped: number;
}

export interface SchedulingAbsencePayload {
  reason_text?: string;
  reason_visibility?: 'DEPARTMENT_PASTOR' | 'DEPARTMENT_PASTOR_ADMIN';
}

export interface SchedulingCoverageClosePayload {
  outcome: 'SUBSTITUTED' | 'NO_REPLACEMENT';
  substitute_participation?: number;
  reason?: string;
}

