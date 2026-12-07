function extractMatches(text, patterns) {
  const matches = [];
  for (const { regex, label } of patterns) {
    const found = text.match(regex);
    if (found) {
      matches.push({
        item: label,
        sourcePhrase: found[0].trim(),
        status: 'CONFIRMED',
      });
    }
  }
  return matches;
}

function analyzeDemo(projectRequest) {
  const text = (projectRequest || '').trim();
  const lower = text.toLowerCase();

  const confirmedRequirements = extractMatches(text, [
    { regex: /\b(website|web\s*app|landing\s*page|portal|dashboard)\b/i, label: 'Web application / website' },
    { regex: /\b(mobile\s*app|ios|android|react\s*native|flutter)\b/i, label: 'Mobile application' },
    { regex: /\b(e-?commerce|shop|store|cart|checkout|payment|stripe)\b/i, label: 'E-commerce / payment integration' },
    { regex: /\b(login|auth|authentication|sign\s*up|user\s*accounts?)\b/i, label: 'User authentication' },
    { regex: /\b(admin\s*panel|cms|manage\s*content|dashboard)\b/i, label: 'Admin / content management' },
    { regex: /\b(api|backend|database|mongodb|mern|node)\b/i, label: 'Backend API & database' },
  ]);

  if (confirmedRequirements.length === 0) {
    confirmedRequirements.push({
      item: 'General software / digital product request',
      sourcePhrase: text.slice(0, 80),
      status: 'CONFIRMED',
    });
  }

  const unclearRequirements = [];
  if (/\b(modern|clean|nice|good|fast|quickly|asap|simple)\b/i.test(text)) {
    const match = text.match(/\b(modern|clean|nice|good|fast|quickly|asap|simple)\b/i);
    unclearRequirements.push({
      item: 'Subjective quality or speed descriptor needs concrete acceptance criteria',
      sourcePhrase: match ? match[0] : 'modern / quickly',
      status: 'UNCLEAR',
    });
  }

  const missingRequirements = [];
  const hasTimeline = /\b(\d+\s*(days?|weeks?|months?)|q[1-4]|deadline|by\s+\w+)\b/i.test(lower);
  const hasBudget = /(\$|₹|€|£|\bbudget\b|\bcost\b|\bprice\b)/i.test(lower);
  const hasTargetUsers = /\b(users?|customers?|students?|patients?|admins?|clients?|b2b|b2c)\b/i.test(lower);

  if (!hasTimeline) {
    missingRequirements.push({
      item: 'Target launch timeline or milestone dates',
      sourcePhrase: 'Not stated in request',
      status: 'MISSING',
    });
  }
  if (!hasBudget) {
    missingRequirements.push({
      item: 'Project budget range or commercial constraints',
      sourcePhrase: 'Not stated in request',
      status: 'MISSING',
    });
  }
  if (!hasTargetUsers) {
    missingRequirements.push({
      item: 'Primary target audience / user personas',
      sourcePhrase: 'Not stated in request',
      status: 'MISSING',
    });
  }

  const shortTitle = text.length > 48 ? `${text.slice(0, 45).trim()}...` : text;

  return {
    title: `Project Brief: ${shortTitle || 'Untitled Request'}`,
    analysisMode: 'DEMO',
    disclaimer: 'Demo Mode Active (Deterministic Heuristic Analyzer): No GEMINI_API_KEY is configured on the Express backend.',
    confirmedRequirements,
    unclearRequirements,
    missingRequirements,
    briefSections: {
      overview: `Client requested: "${text}". Scope is grounded strictly in stated phrases.`,
      targetUsers: hasTargetUsers ? 'Mentioned in request (see confirmed requirements)' : 'To be confirmed',
      coreFeatures: confirmedRequirements.map((r) => r.item).join('; '),
      timeline: hasTimeline ? 'Mentioned in request (see confirmed requirements)' : 'To be confirmed',
      budget: hasBudget ? 'Mentioned in request (see confirmed requirements)' : 'To be confirmed',
      constraints: 'To be confirmed',
    },
    deliverables: [
      { id: 'del-1', title: 'Discovery & Requirements Sign-off', completed: false },
      { id: 'del-2', title: 'UI/UX Wireframes & Architecture Plan', completed: false },
      { id: 'del-3', title: 'Core Implementation & Integration', completed: false },
      { id: 'del-4', title: 'QA Testing & Production Deployment', completed: false },
    ],
    clientQuestions: [
      ...(!hasTimeline
        ? [{ priority: 'HIGH', question: 'What is your target launch date or preferred timeline?', reason: 'No timeline was specified in the initial request.' }]
        : []),
      ...(!hasBudget
        ? [{ priority: 'HIGH', question: 'Do you have an allocated budget range for this project?', reason: 'Budget helps determine scope and technology choices.' }]
        : []),
      ...(!hasTargetUsers
        ? [{ priority: 'MEDIUM', question: 'Who are the primary users and what key problem does this solve for them?', reason: 'Target user personas were not explicitly stated.' }]
        : []),
      {
        priority: 'LOW',
        question: 'Are there any existing brand guidelines, designs, or third-party integrations required?',
        reason: 'Clarifies technical and design constraints early.',
      },
    ],
  };
}

module.exports = { analyzeDemo };
