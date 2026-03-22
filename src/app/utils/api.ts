/**
 * Static mock implementation — no backend required.
 * All functions return pre-generated data immediately.
 */

import { generateWeekPlan } from './mockData';
import { themeLibrary, ThemeDetail } from './themeData';

export const DEFAULT_USER_ID = "local-user";

// ── Types ────────────────────────────────────────────────────

export interface ThemePoolItem {
  id: string;
  theme_data: Record<string, unknown>;
  plan_id?: string | null;
}

export interface ThemePoolResponse {
  themes: ThemePoolItem[];
  generating: boolean;
  pool_size: number;
}

export interface GenerateThemesParams {
  userId?: string;
  childAges?: string[];
  themeCount?: number;
}

export interface GeneratePlanParams {
  userId?: string;
  selectedTheme: Record<string, unknown>;
  themePoolId?: string;
}

export interface WeekPlanSummary {
  id: string;
  global_week_number: number;
  week_of_month: number;
  month: number;
  year: number;
  theme: string;
  theme_emoji: string;
  week_range: string;
  palette: Record<string, string> | null;
  domains: string[] | null;
  created_at: string | null;
}

export interface PlanPositionUpdate {
  plan_id: string;
}

export interface SwapThemeResult {
  status: 'existing' | 'generated';
  plan_id: string | null;
}

export interface DownloadPDFParams {
  userId?: string;
  planId: string;
  cachedPdfUrl?: string | null;
}

export type MaterialType = 'alphabet' | 'number' | 'shape' | 'color';

// ── Helpers ───────────────────────────────────────────────────

function themeToApiFormat(t: ThemeDetail): Record<string, unknown> {
  return {
    id: t.id,
    name: t.name,
    emoji: t.emoji,
    letter: t.letter,
    shape: t.shape,
    mood: t.mood,
    atmosphere: t.atmosphere,
    visual_direction: t.visualDirection,
    palette: {
      primary: t.palette.hex.primary,
      secondary: t.palette.hex.secondary,
      accent: t.palette.hex.accent,
      background: t.palette.hex.background,
    },
    circle_time: {
      greeting_style: t.circleTime.greetingStyle,
      counting_context: t.circleTime.countingContext,
      letter_examples: t.circleTime.letterExamples,
      movement_prompt: t.circleTime.movementPrompt,
      color: t.circleTime.color,
    },
    activities: t.activities,
    environment: {
      description: t.environment.description,
      visual_elements: t.environment.visualElements,
      ambiance: t.environment.ambiance,
    },
  };
}

function weekPlanToApiFormat(plan: ReturnType<typeof generateWeekPlan>): Record<string, unknown> {
  return {
    id: plan.id,
    week_number: plan.weekNumber,
    week_range: plan.weekRange,
    theme: plan.theme,
    theme_emoji: plan.themeEmoji,
    domains: plan.domains,
    objectives: plan.objectives,
    daily_plans: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => ({
      day,
      activities: plan.activities
        .filter(a => a.day === day)
        .map(a => ({
          day: a.day,
          title: a.title,
          domain: a.domain,
          materials: a.materials,
          description: a.description,
          adaptations: a.adaptations.map(ad => ({
            age_group: ad.age,
            description: ad.content,
          })),
        })),
    })),
    circle_time: {
      letter: plan.circleTime.letter,
      color: plan.circleTime.color,
      shape: plan.circleTime.shape,
      counting_to: plan.circleTime.countingTo,
      letter_word: plan.circleTime.letterWord,
      counting_object: plan.circleTime.countingObject,
      color_object: plan.circleTime.colorObject,
      greeting_song: {
        title: plan.circleTime.greetingSong.title,
        script: plan.circleTime.greetingSong.script,
        youtube_url: plan.circleTime.greetingSong.videoUrl,
        duration: plan.circleTime.greetingSong.duration,
      },
      goodbye_song: {
        title: plan.circleTime.goodbyeSong.title,
        script: plan.circleTime.goodbyeSong.script,
        youtube_url: plan.circleTime.goodbyeSong.videoUrl,
        duration: plan.circleTime.goodbyeSong.duration,
      },
      yoga_poses: plan.circleTime.yogaPoses.map(yp => ({
        name: yp.name,
        image_url: yp.imageUrl,
        how_to: yp.howTo,
        creative_cues: yp.creativeCues,
      })),
    },
    newsletter: {
      professional_version: plan.newsletter.professional,
      warm_version: plan.newsletter.warm,
    },
    cover_image_url: plan.coverImageUrl ?? null,
    pdf_url: null,
    palette: plan.palette ?? null,
  };
}

// ── Static Theme Pool ─────────────────────────────────────────

const POOL_SIZE = 5;
let poolOffset = 0;

function buildStaticPool(offset: number): ThemePoolItem[] {
  const len = themeLibrary.length;
  return Array.from({ length: POOL_SIZE }, (_, i) => {
    const theme = themeLibrary[(offset + i) % len];
    return {
      id: `pool-${offset + i}`,
      theme_data: themeToApiFormat(theme),
      plan_id: null,
    };
  });
}

// ── Theme Pool ──────────────────────────────────────────────

export async function fetchThemePool(): Promise<ThemePoolResponse> {
  return {
    themes: buildStaticPool(poolOffset),
    generating: false,
    pool_size: POOL_SIZE,
  };
}

export async function refreshThemePool(_keepIds: string[]): Promise<ThemePoolResponse> {
  poolOffset = (poolOffset + POOL_SIZE) % themeLibrary.length;
  return {
    themes: buildStaticPool(poolOffset),
    generating: false,
    pool_size: POOL_SIZE,
  };
}

// ── Legacy Themes ────────────────────────────────────────────

export async function generateThemes(): Promise<{ themes: Record<string, unknown>[] }> {
  return { themes: themeLibrary.slice(0, 5).map(themeToApiFormat) };
}

// ── Planner ──────────────────────────────────────────────────

let planCounter = 1;

export async function generatePlan(
  _params: GeneratePlanParams
): Promise<{ status: string; plan: Record<string, unknown>; plan_id: string | null }> {
  const weekNumber = planCounter++;
  const plan = generateWeekPlan(weekNumber);
  return {
    status: 'complete',
    plan: weekPlanToApiFormat(plan),
    plan_id: plan.id,
  };
}

// ── Plan History ────────────────────────────────────────────

function buildStaticSummary(weekNumber: number): WeekPlanSummary {
  const plan = generateWeekPlan(weekNumber);
  const startDate = new Date(2026, 1, 23 + (weekNumber - 1) * 7);
  return {
    id: plan.id,
    global_week_number: weekNumber,
    week_of_month: ((weekNumber - 1) % 4) + 1,
    month: startDate.getMonth() + 1,
    year: startDate.getFullYear(),
    theme: plan.theme,
    theme_emoji: plan.themeEmoji,
    week_range: plan.weekRange,
    palette: plan.palette ?? null,
    domains: plan.domains,
    created_at: new Date().toISOString(),
  };
}

const STATIC_PLANS: WeekPlanSummary[] = Array.from({ length: 4 }, (_, i) =>
  buildStaticSummary(i + 1)
);

export async function fetchAllPlans(): Promise<WeekPlanSummary[]> {
  return [...STATIC_PLANS];
}

export async function deletePlan(_planId: string): Promise<void> {
  // No-op in static mode — caller manages local state
}

export async function reorderPlans(
  updates: PlanPositionUpdate[]
): Promise<WeekPlanSummary[]> {
  const planMap = new Map(STATIC_PLANS.map(p => [p.id, p]));
  return updates.map(u => planMap.get(u.plan_id)).filter(Boolean) as WeekPlanSummary[];
}

export async function fetchPlanById(planId: string): Promise<Record<string, unknown>> {
  const match = planId.match(/^week-(\d+)$/);
  const weekNumber = match ? parseInt(match[1], 10) : 1;
  const plan = generateWeekPlan(weekNumber);
  return weekPlanToApiFormat(plan);
}

// ── Theme Swap ──────────────────────────────────────────────

export async function swapTheme(
  currentPlanId: string,
  _poolThemeId: string
): Promise<SwapThemeResult> {
  const match = currentPlanId.match(/^week-(\d+)$/);
  const weekNumber = match ? parseInt(match[1], 10) : 1;
  const nextWeek = (weekNumber % 10) + 1;
  return { status: 'existing', plan_id: `week-${nextWeek}` };
}

// ── PDF / Material Downloads ─────────────────────────────────

export async function downloadPlanPDF(): Promise<Blob> {
  throw new Error('PDF download requires the backend server.');
}

export async function regeneratePlanPDF(): Promise<Blob> {
  throw new Error('PDF regeneration requires the backend server.');
}

export async function downloadMaterial(): Promise<string> {
  throw new Error('Material download requires the backend server.');
}
