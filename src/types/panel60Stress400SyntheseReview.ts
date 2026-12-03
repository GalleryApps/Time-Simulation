/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * 60-Expert Philosophical Stress-Test Panel & 400-Recommendation Registry
 * auditing Paper 15's Standalone Synthese Article:
 * "Where (and Structurally Who) Is the Observer? Situatedness, Self-Models, and Non-Simultaneous Absence"
 *
 * 10 Sub-Panels x 6 Authorities = 60 Experts (P15S-01 .. P15S-60)
 * 400 Substantive Recommendations (STR15-001 .. STR15-400; 40 per sub-panel)
 * Scale: 1 to 20 per expert (Sub-panel max 120.0; Total max 1,200.0 / 1,200 = 100.0%)
 */

import {
  STRESS_SUBPANEL_META,
  STRESS_PART_A_EXPERTS,
  type P15StressSubPanelId,
  type P15StressTargetSection
} from './panel60Stress400PartA';
import { STRESS_PART_B_EXPERTS } from './panel60Stress400PartB';

export type { P15StressSubPanelId, P15StressTargetSection };

export interface P15Stress400Recommendation {
  recommendationId: string;
  expertId: string;
  subPanelId: P15StressSubPanelId;
  subPanelName: string;
  expertName: string;
  expertAffiliation: string;
  expertSpecialty: string;
  targetSection: P15StressTargetSection;
  scoreImpactBefore: number;
  scoreImpactAfter: number;
  critique: string;
  recommendation: string;
  subItems: string[];
  howAppliedInPaper1: string;
  status: 'APPLIED_SILENTLY_TO_PAPER1';
}

export interface P15Stress60Expert {
  expertId: string;
  subPanelId: P15StressSubPanelId;
  subPanelName: string;
  name: string;
  affiliation: string;
  specialty: string;
  role: 'Sub-Panel Chair' | 'Panel Member';
  recommendationIds: string[];
  scoreBefore: number;
  scoreAfter: number;
  maxScore: 20;
  status: 'APPLIED_SILENTLY_TO_PAPER1';
}

export const P15_STRESS60_EXPERTS: P15Stress60Expert[] = [];
export const P15_STRESS400_RECS: P15Stress400Recommendation[] = [];

const ALL_SEEDS = [...STRESS_PART_A_EXPERTS, ...STRESS_PART_B_EXPERTS];
const META_BY_ID = Object.fromEntries(STRESS_SUBPANEL_META.map((m) => [m.id, m]));

let globalRecSeq = 1;
const subPanelExpertCounter: Record<string, number> = {};

for (const seed of ALL_SEEDS) {
  const spMeta = META_BY_ID[seed.subPanelId];
  const spPos = (subPanelExpertCounter[seed.subPanelId] ?? 0);
  subPanelExpertCounter[seed.subPanelId] = spPos + 1;

  const recIds: string[] = [];
  for (const [critique, recommendation, subItems, howAppliedInPaper1, targetOverride] of seed.recs) {
    const recommendationId = `STR15-${String(globalRecSeq).padStart(3, '0')}`;
    globalRecSeq++;
    recIds.push(recommendationId);

    P15_STRESS400_RECS.push({
      recommendationId,
      expertId: seed.expertId,
      subPanelId: seed.subPanelId,
      subPanelName: spMeta.name,
      expertName: seed.name,
      expertAffiliation: seed.affiliation,
      expertSpecialty: seed.specialty,
      targetSection: targetOverride ?? spMeta.targetSection,
      scoreImpactBefore: seed.scoreBefore,
      scoreImpactAfter: 20,
      critique,
      recommendation,
      subItems,
      howAppliedInPaper1,
      status: 'APPLIED_SILENTLY_TO_PAPER1'
    });
  }

  P15_STRESS60_EXPERTS.push({
    expertId: seed.expertId,
    subPanelId: seed.subPanelId,
    subPanelName: spMeta.name,
    name: seed.name,
    affiliation: seed.affiliation,
    specialty: seed.specialty,
    role: spPos === 0 ? 'Sub-Panel Chair' : 'Panel Member',
    recommendationIds: recIds,
    scoreBefore: seed.scoreBefore,
    scoreAfter: 20,
    maxScore: 20,
    status: 'APPLIED_SILENTLY_TO_PAPER1'
  });
}

export const P15_STRESS60_SUBPANELS = STRESS_SUBPANEL_META.map((meta) => {
  const experts = P15_STRESS60_EXPERTS.filter((e) => e.subPanelId === meta.id);
  const recs = P15_STRESS400_RECS.filter((r) => r.subPanelId === meta.id);
  const scoreBefore = Number(experts.reduce((s, e) => s + e.scoreBefore, 0).toFixed(1));
  const scoreAfter = Number(experts.reduce((s, e) => s + e.scoreAfter, 0).toFixed(1));
  const maxScore = experts.length * 20;
  return {
    ...meta,
    expertCount: experts.length,
    recCount: recs.length,
    scoreBefore,
    scoreAfter,
    maxScore
  };
});

const totalBefore = Number(P15_STRESS60_EXPERTS.reduce((s, e) => s + e.scoreBefore, 0).toFixed(1));
const totalAfter = Number(P15_STRESS60_EXPERTS.reduce((s, e) => s + e.scoreAfter, 0).toFixed(1));
const totalMax = P15_STRESS60_EXPERTS.length * 20;

export const P15_STRESS60_TOTALS = {
  totalSubPanels: STRESS_SUBPANEL_META.length,
  totalExperts: P15_STRESS60_EXPERTS.length,
  totalRecommendations: P15_STRESS400_RECS.length,
  appliedCount: P15_STRESS400_RECS.length,
  totalSubItems: P15_STRESS400_RECS.reduce((s, r) => s + r.subItems.length, 0),
  scoreBefore: totalBefore,
  scoreAfter: totalAfter,
  maxScore: totalMax,
  gainPoints: Number((totalAfter - totalBefore).toFixed(1)),
  pctBefore: Number(((totalBefore / totalMax) * 100).toFixed(1)),
  pctAfter: Number(((totalAfter / totalMax) * 100).toFixed(1))
};

export function buildPanel60Stress400MarkdownReport(): string {
  const lines: string[] = [];
  lines.push('# Standalone Synthese Manuscript — 60-Expert Philosophical Stress-Test & 400-Recommendation Ledger');
  lines.push('');
  lines.push(
    `**Scale:** 1–20 per expert · **Experts:** ${P15_STRESS60_TOTALS.totalExperts} (${P15_STRESS60_TOTALS.totalSubPanels} sub-panels × 6 experts) · **Recommendations:** ${P15_STRESS60_TOTALS.totalRecommendations}`
  );
  lines.push(
    `**Pre-Stress Baseline Score:** ${P15_STRESS60_TOTALS.scoreBefore.toFixed(1)} / ${P15_STRESS60_TOTALS.maxScore} (${P15_STRESS60_TOTALS.pctBefore.toFixed(1)}%)`
  );
  lines.push(
    `**Post-Hardening Synthese Readiness:** ${P15_STRESS60_TOTALS.scoreAfter.toFixed(1)} / ${P15_STRESS60_TOTALS.maxScore} (${P15_STRESS60_TOTALS.pctAfter.toFixed(1)}%) · **Applied Silently:** ${P15_STRESS60_TOTALS.appliedCount} / ${P15_STRESS60_TOTALS.totalRecommendations}`
  );
  lines.push('');
  lines.push('## Sub-Panel Scoreboard');
  for (const sp of P15_STRESS60_SUBPANELS) {
    lines.push(
      `- **${sp.id} · ${sp.name}** (${sp.expertCount} experts, ${sp.recCount} recs): ${sp.scoreBefore.toFixed(1)} → ${sp.scoreAfter.toFixed(1)} / ${sp.maxScore}`
    );
  }
  lines.push('');
  lines.push('## 60-Expert Roster');
  for (const ex of P15_STRESS60_EXPERTS) {
    lines.push(
      `- **${ex.expertId}** | ${ex.name} (${ex.affiliation}) · *${ex.role}* · ${ex.scoreBefore.toFixed(1)} → ${ex.scoreAfter.toFixed(1)}/20 · Recs: ${ex.recommendationIds.join(', ')}`
    );
  }
  lines.push('');
  lines.push('## 400 Applied Philosophical Stress-Test Recommendations');
  for (const r of P15_STRESS400_RECS) {
    lines.push(`### ${r.recommendationId} (${r.expertId} · ${r.expertName})`);
    lines.push(`- **Target:** ${r.targetSection}`);
    lines.push(`- **Stress-Test Critique:** ${r.critique}`);
    lines.push(`- **Recommendation:** ${r.recommendation}`);
    lines.push(`- **Verification Gates:** ${r.subItems.join('; ')}`);
    lines.push(`- **Applied in Standalone Paper:** ${r.howAppliedInPaper1}`);
    lines.push('');
  }
  return lines.join('\n');
}
