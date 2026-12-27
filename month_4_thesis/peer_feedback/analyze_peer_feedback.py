#!/usr/bin/env python3
"""
analyze_peer_feedback.py
Reproducible Qualitative UX & Usability Analysis Script (n = 8, P1–P8).

IMPORTANT DATA INTEGRITY NOTE:
The raw notes in raw_peer_feedback_P1_P8.md contain qualitative verbal responses
rather than numeric 1–5 Likert integers. This script does NOT fabricate numeric
Likert ratings. Instead, it computes:
  1. Exact cohort counts (Technical vs. Non-Technical, matching actual participant backgrounds).
  2. Exact comprehension check rates (distinguishing Unverifiable vs. Undisclosed AI).
  3. Exact frequencies of post-hoc coded qualitative response categories
     (Positive / Conditional or Mixed / Negative or Unclear) for Q1–Q5.
  4. Exact counts of recurring UX themes / suggestions across open feedback.
  5. Renders a 300-DPI stacked horizontal bar chart (fig4_peer_usability_summary.png)
     matching the palette and typography of fig1–fig3.

Author: Pratyay Mondal (THWS)
License: Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)
"""

import json
import os
from collections import Counter

os.environ.setdefault('MPLCONFIGDIR', '/tmp/matplotlib_cache')

try:
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    HAS_MATPLOTLIB = True
except ImportError:
    HAS_MATPLOTLIB = False

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
INPUT_JSON = os.path.join(SCRIPT_DIR, 'peer_feedback_structured.json')
FIG_PATH = os.path.join(SCRIPT_DIR, 'fig4_peer_usability_summary.png')

ITEMS = [
    ('q1_coded', 'Q1: Legal Verdict Clarity'),
    ('q2_coded', 'Q2: Unverifiable vs. Undisclosed AI'),
    ('q3_coded', 'Q3: Visual Non-Intrusiveness'),
    ('q4_coded', 'Q4: Top-to-Bottom Drawer Layout'),
    ('q5_coded', 'Q5: Perceived Trust & Usefulness'),
]
CATEGORIES = ['Positive', 'Conditional / Mixed', 'Negative / Unclear']
COMP_CLASSES = [
    'Independent (Full)',
    'Independent (Mostly/Almost)',
    'Needed Hint / Unclear Initially',
]


def summarize_group(name, rows):
    n = len(rows)
    print(f"\n=== {name} (n = {n}) ===")
    comp_counts = Counter(r['comprehension_class'] for r in rows)
    full = comp_counts['Independent (Full)']
    mostly = comp_counts['Independent (Mostly/Almost)']
    hint = comp_counts['Needed Hint / Unclear Initially']
    print(f"Comprehension check:")
    print(f"  - Independent (Full):             {full}/{n} ({full / n * 100:.1f}%)")
    print(f"  - Independent (Mostly/Almost):    {mostly}/{n} ({mostly / n * 100:.1f}%)")
    print(f"  - Combined Independent (no hint): {full + mostly}/{n} ({(full + mostly) / n * 100:.1f}%)")
    print(f"  - Needed Hint / Unclear Initially:{hint}/{n} ({hint / n * 100:.1f}%)")
    print("Coded qualitative responses (raw numeric 1–5 Likert scores: NOT RECORDED):")
    for key, label in ITEMS:
        c = Counter(r[key] for r in rows)
        parts = [f"{cat}: {c[cat]}/{n} ({c[cat] / n * 100:.1f}%)" for cat in CATEGORIES]
        print(f"  - {label:36s} | " + " | ".join(parts))


def summarize_themes(rows):
    themes = {
        'Rename "Platform Tagged" badge': ['P1', 'P2', 'P4', 'P5', 'P6', 'P8'],
        'Rename "Undisclosed AI" badge': ['P1', 'P5', 'P6', 'P8'],
        'Any badge naming clarity concern (incl. P7 "all badges")': ['P1', 'P2', 'P4', 'P5', 'P6', 'P7', 'P8'],
        'Conditional trust pending accuracy/utility/approval': ['P1', 'P2', 'P3', 'P4', 'P6'],
        'Initial confusion between grey vs. red / middle badges': ['P3', 'P4', 'P6', 'P7', 'P8'],
    }
    print("\n=== Recurring Open-Feedback / Thematic Counts (n = 8) ===")
    for theme, ids in themes.items():
        print(f"  - {theme}: {len(ids)}/{len(rows)} ({len(ids) / len(rows) * 100:.1f}%) [{', '.join(ids)}]")


def render_chart(rows):
    if not HAS_MATPLOTLIB:
        print("[Warning] matplotlib not installed; skipping chart generation.")
        return

    n = len(rows)
    labels = [label for _, label in ITEMS][::-1]
    keys = [key for key, _ in ITEMS][::-1]

    pos = [sum(1 for r in rows if r[k] == 'Positive') for k in keys]
    mix = [sum(1 for r in rows if r[k] == 'Conditional / Mixed') for k in keys]
    neg = [sum(1 for r in rows if r[k] == 'Negative / Unclear') for k in keys]

    fig, ax = plt.subplots(figsize=(9.2, 4.8), dpi=300)
    y = list(range(len(labels)))
    bar_h = 0.56

    ax.barh(y, pos, height=bar_h, color='#10b981', edgecolor='#1f2937', linewidth=0.7,
            label='Positive')
    ax.barh(y, mix, left=pos, height=bar_h, color='#f59e0b', edgecolor='#1f2937', linewidth=0.7,
            label='Conditional / Mixed / After Explanation')
    left_neg = [p + m for p, m in zip(pos, mix)]
    ax.barh(y, neg, left=left_neg, height=bar_h, color='#ef4444', edgecolor='#1f2937', linewidth=0.7,
            label='Negative / Unclear')

    for i in range(len(y)):
        if pos[i] > 0:
            ax.text(pos[i] / 2, y[i], f"{pos[i]}", ha='center', va='center',
                    color='white', fontsize=9.5, fontweight='bold')
        if mix[i] > 0:
            ax.text(pos[i] + mix[i] / 2, y[i], f"{mix[i]}", ha='center', va='center',
                    color='#1f2937', fontsize=9.5, fontweight='bold')
        if neg[i] > 0:
            ax.text(left_neg[i] + neg[i] / 2, y[i], f"{neg[i]}", ha='center', va='center',
                    color='white', fontsize=9.5, fontweight='bold')

    ax.set_yticks(y)
    ax.set_yticklabels(labels, fontsize=9.5, fontweight='bold')
    ax.set_xlim(0, n)
    ax.set_xticks(range(0, n + 1))
    ax.set_xlabel('Number of Participants (n = 8)', fontsize=10, fontweight='bold')
    ax.set_title(
        'Peer Usability Evaluation: Post-Hoc Coded Qualitative Responses (n = 8)\n'
        'Note: Raw notes recorded verbal responses rather than numeric 1–5 Likert scores',
        fontsize=11, fontweight='bold', pad=14
    )
    ax.grid(axis='x', linestyle=':', alpha=0.6)
    ax.set_axisbelow(True)
    ax.legend(loc='upper center', bbox_to_anchor=(0.5, -0.16), ncol=3, framealpha=0.95, fontsize=8.8)

    plt.tight_layout()
    plt.savefig(FIG_PATH, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"\n[Figure] Saved: {FIG_PATH}")


def main():
    with open(INPUT_JSON, 'r', encoding='utf-8') as f:
        rows = json.load(f)

    print("================================================================================")
    print("THWS Master's Thesis — Peer Usability & UX Analysis (n = 8, P1–P8)")
    print("================================================================================")
    tech = [r for r in rows if r['cohort'] == 'Technical']
    nontech = [r for r in rows if r['cohort'] == 'Non-Technical']

    print(f"Total participants: {len(rows)}")
    print(f"  - Technical cohort (AI/CS):       {len(tech)} ({', '.join(r['id'] for r in tech)})")
    print(f"  - Non-Technical cohort (Other):   {len(nontech)} ({', '.join(r['id'] for r in nontech)})")

    env_counts = Counter(r['environment'] for r in rows)
    print(f"Browser/OS distribution: {dict(env_counts)}")

    summarize_group('Overall Cohort', rows)
    summarize_group('Technical Cohort (P1, P2, P4)', tech)
    summarize_group('Non-Technical Cohort (P3, P5, P6, P7, P8)', nontech)
    summarize_themes(rows)
    render_chart(rows)


if __name__ == '__main__':
    main()
