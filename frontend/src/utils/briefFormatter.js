const valOrTbc = (value) => {
  if (!value || !String(value).trim()) return 'To be confirmed';
  return String(value).trim();
};

export function formatBriefSection(brief) {
  const objectives = (brief.objectives || []).length
    ? brief.objectives.map((o, i) => `  ${i + 1}. ${o}`).join('\n')
    : '  - To be confirmed';

  const requirements = (brief.confirmedRequirements || []).length
    ? brief.confirmedRequirements
        .map((r, i) => `  ${i + 1}. ${r.requirement} (Source: "${r.sourcePhrase || 'Direct request'}")`)
        .join('\n')
    : '  - To be confirmed';

  const constraints = (brief.constraints || []).length
    ? brief.constraints.map((c) => `  - ${c}`).join('\n')
    : '  - To be confirmed';

  const deliverableList = brief.deliverables || [];
  const doneCount = deliverableList.filter((d) => d.completed).length;
  const deliverables = deliverableList.length
    ? deliverableList
        .map((d) => `  [${d.completed ? 'x' : ' '}] ${d.title}${d.description ? ` — ${d.description}` : ''}`)
        .join('\n')
    : '  - To be confirmed';

  return [
    `# PROJECT BRIEF: ${valOrTbc(brief.projectTitle)}`,
    brief.mode === 'DEMO' ? `[Generated in Demo Heuristic Mode — Not Live AI]` : null,
    '',
    `## Original Project Request`,
    valOrTbc(brief.originalRequest),
    '',
    `## Overview`,
    valOrTbc(brief.overview),
    '',
    `## Objectives`,
    objectives,
    '',
    `## Confirmed Requirements`,
    requirements,
    '',
    `## Constraints`,
    constraints,
    '',
    `## Deliverables (${doneCount}/${deliverableList.length} completed)`,
    deliverables,
    '',
    `## Deadline`,
    valOrTbc(brief.deadline),
    '',
    `## Responsibilities`,
    valOrTbc(brief.responsibilities)
  ]
    .filter((line) => line !== null && line !== undefined)
    .join('\n');
}

export function formatRequirementsSection(brief) {
  const confirmed = (brief.confirmedRequirements || []).length
    ? brief.confirmedRequirements
        .map((r, i) => `${i + 1}. ${r.requirement}\n   Source: "${r.sourcePhrase || 'N/A'}"\n   Note: ${r.explanation || ''}`)
        .join('\n')
    : 'None confirmed yet.';

  const unclear = (brief.unclearRequirements || []).length
    ? brief.unclearRequirements
        .map((u, i) => `${i + 1}. ${u.requirement}\n   Source: "${u.sourcePhrase || 'N/A'}"\n   Ambiguity: ${u.ambiguityReason || u.explanation || ''}`)
        .join('\n')
    : 'None detected.';

  const missing = (brief.missingRequirements || []).length
    ? brief.missingRequirements
        .map((m, i) => `${i + 1}. [${m.priority || 'MEDIUM'}] ${m.topic}: ${m.description}`)
        .join('\n')
    : 'None identified.';

  return [
    `## CONFIRMED REQUIREMENTS`,
    confirmed,
    '',
    `## UNCLEAR REQUIREMENTS (NEEDS CLARIFICATION)`,
    unclear,
    '',
    `## MISSING INFORMATION (TO BE CONFIRMED)`,
    missing
  ].join('\n');
}

export function formatChecklistSection(deliverables = []) {
  if (!deliverables.length) {
    return 'Deliverables Checklist:\n- To be confirmed';
  }
  const doneCount = deliverables.filter((d) => d.completed).length;
  const pct = Math.round((doneCount / deliverables.length) * 100);
  const lines = deliverables.map(
    (d) => `- [${d.completed ? 'x' : ' '}] ${d.title}${d.description ? ` — ${d.description}` : ''}`
  );
  return `## DELIVERABLES CHECKLIST (${doneCount}/${deliverables.length} — ${pct}%)\n${lines.join('\n')}`;
}

export function formatQuestionsSection(questions = []) {
  if (!questions.length) {
    return 'Client Clarification Questions:\n- None added yet.';
  }
  const lines = questions.map(
    (q, idx) =>
      `${idx + 1}. [${q.priority || 'MEDIUM'}] ${q.question}` +
      (q.relatedTopic ? `\n   Topic: ${q.relatedTopic}` : '') +
      (q.rationale ? `\n   Why it matters: ${q.rationale}` : '')
  );
  return `## PRIORITISED CLIENT QUESTIONS\n${lines.join('\n')}`;
}

export function formatEverything(brief) {
  return [
    formatBriefSection(brief),
    '',
    '---',
    '',
    formatRequirementsSection(brief),
    '',
    '---',
    '',
    formatQuestionsSection(brief.clientQuestions || [])
  ].join('\n');
}
