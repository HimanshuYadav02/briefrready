import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import LandingPage from './pages/LandingPage';
import WorkspacePage from './pages/WorkspacePage';
import SavedProjectsPage from './pages/SavedProjectsPage';
import EditableBriefPanel from './components/EditableBriefPanel';
import DeliverablesChecklist from './components/DeliverablesChecklist';
import ClientQuestionsPanel from './components/ClientQuestionsPanel';
import CopyToolbar from './components/CopyToolbar';
import { briefReadyApi } from './services/api';

vi.mock('./services/api', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    briefReadyApi: {
      getHealth: vi.fn(),
      analyseRequest: vi.fn(),
      analyseDemo: vi.fn(),
      listProjects: vi.fn(),
      getProject: vi.fn(),
      createProject: vi.fn(),
      updateProject: vi.fn(),
      deleteProject: vi.fn()
    }
  };
});

const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

describe('LandingPage', () => {
  it('renders hero heading and Start Analysing CTA', () => {
    render(
      <MemoryRouter future={routerFuture}>
        <LandingPage />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Turn Vague Ideas Into Clear Project Briefs\./i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Start Analysing/i })[0]).toHaveAttribute('href', '/workspace');
    expect(screen.getByText(/How BriefReady Works/i)).toBeInTheDocument();
  });
});

describe('DeliverablesChecklist', () => {
  it('toggles completion, adds items, and updates completion percentage', () => {
    const Wrapper = () => {
      const [items, setItems] = React.useState([
        { id: 'd1', title: 'Setup repo', description: 'Init git', completed: false }
      ]);
      return <DeliverablesChecklist deliverables={items} onChangeDeliverables={setItems} />;
    };

    render(<Wrapper />);
    expect(screen.getByTestId('completion-percentage')).toHaveTextContent('0/1 Completed (0%)');

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(screen.getByTestId('completion-percentage')).toHaveTextContent('1/1 Completed (100%)');

    fireEvent.change(screen.getByLabelText(/New deliverable title/i), {
      target: { value: 'Deploy staging' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Add Item/i }));
    expect(screen.getByTestId('completion-percentage')).toHaveTextContent('1/2 Completed (50%)');
    expect(screen.getByText('Deploy staging')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText(/Edit deliverable Deploy staging/i));
    const editTitleInput = screen.getByLabelText(/Edit deliverable title/i);
    fireEvent.change(editTitleInput, { target: { value: 'Deploy production' } });
    fireEvent.keyDown(editTitleInput, { key: 'Enter' });
    expect(screen.getByText('Deploy production')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText(/Delete deliverable Deploy production/i));
    expect(screen.queryByText('Deploy production')).not.toBeInTheDocument();
  });
});

describe('ClientQuestionsPanel', () => {
  it('adds, filters, edits, copies, and deletes questions', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    });
    Object.defineProperty(window, 'isSecureContext', {
      value: true,
      configurable: true
    });

    const Wrapper = () => {
      const [questions, setQuestions] = React.useState([
        { id: 'q1', question: 'What is the target launch date?', priority: 'HIGH', relatedTopic: 'Timeline' }
      ]);
      return <ClientQuestionsPanel questions={questions} onChangeQuestions={setQuestions} onNotify={vi.fn()} />;
    };

    render(<Wrapper />);
    expect(screen.getByText(/What is the target launch date\?/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/New client question/i), {
      target: { value: 'Who manages hosting?' }
    });
    fireEvent.change(screen.getByLabelText(/New question priority/i), {
      target: { value: 'LOW' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Add Question/i }));
    expect(screen.getByText(/Who manages hosting\?/i)).toBeInTheDocument();

    // Filter by LOW
    fireEvent.click(screen.getByRole('button', { name: /^LOW$/i }));
    expect(screen.queryByText(/What is the target launch date\?/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Who manages hosting\?/i)).toBeInTheDocument();

    // Reset filter to ALL and edit first question
    fireEvent.click(screen.getByRole('button', { name: /All \(2\)/i }));
    fireEvent.click(screen.getByLabelText(/Edit question 1/i));
    fireEvent.change(screen.getByLabelText(/Edit client question/i), {
      target: { value: 'What is the confirmed launch date?' }
    });
    fireEvent.click(screen.getByRole('button', { name: /^Save$/i }));
    expect(screen.getByText(/What is the confirmed launch date\?/i)).toBeInTheDocument();

    // Copy single question
    fireEvent.click(screen.getByLabelText(/Copy question 1/i));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith('[HIGH] What is the confirmed launch date?'));

    fireEvent.click(screen.getByLabelText(/Delete question 1/i));
    expect(screen.queryByText(/What is the confirmed launch date\?/i)).not.toBeInTheDocument();
  });
});

describe('CopyToolbar', () => {
  it('copies formatted text across all five export buttons', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    });
    Object.defineProperty(window, 'isSecureContext', {
      value: true,
      configurable: true
    });

    const sampleBrief = {
      projectTitle: 'Website Refresh',
      originalRequest: 'Build a modern website quickly.',
      overview: 'Website build requested.',
      objectives: ['To be confirmed'],
      constraints: ['To be confirmed'],
      deadline: 'To be confirmed',
      responsibilities: 'To be confirmed',
      confirmedRequirements: [{ id: 'c1', requirement: 'Build a website', sourcePhrase: 'website' }],
      unclearRequirements: [{ id: 'u1', requirement: 'Define modern', sourcePhrase: 'modern', ambiguityReason: 'Subjective' }],
      missingRequirements: [{ id: 'm1', topic: 'Budget', description: 'Not provided', priority: 'HIGH' }],
      deliverables: [{ id: 'd1', title: 'Discovery', completed: false }],
      clientQuestions: [{ id: 'q1', question: 'What is your budget?', priority: 'HIGH' }]
    };

    const onNotify = vi.fn();
    render(<CopyToolbar brief={sampleBrief} onNotify={onNotify} />);

    fireEvent.click(screen.getByRole('button', { name: /Copy Project Brief/i }));
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(1));
    expect(writeText.mock.calls[0][0]).toContain('# PROJECT BRIEF: Website Refresh');

    fireEvent.click(screen.getByRole('button', { name: /Copy Requirements/i }));
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(2));
    expect(writeText.mock.calls[1][0]).toContain('CONFIRMED REQUIREMENTS');

    fireEvent.click(screen.getByRole('button', { name: /Copy Checklist/i }));
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(3));
    expect(writeText.mock.calls[2][0]).toContain('DELIVERABLES CHECKLIST (0/1 — 0%)');

    fireEvent.click(screen.getByRole('button', { name: /Copy Questions/i }));
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(4));
    expect(writeText.mock.calls[3][0]).toContain('What is your budget?');

    fireEvent.click(screen.getByRole('button', { name: /Copy Everything/i }));
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(5));
    expect(writeText.mock.calls[4][0]).toContain('Website Refresh');
    expect(writeText.mock.calls[4][0]).toContain('What is your budget?');
  });
});

describe('WorkspacePage integration with mocked API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('validates short input, runs demo analysis, saves brief, and clears workspace', async () => {
    briefReadyApi.getHealth.mockResolvedValue({
      status: 'UP',
      aiConfigured: false,
      model: 'gemini-3.8-flash'
    });
    const demoPayload = {
      projectTitle: 'Website Development Brief',
      originalRequest: 'Build a modern website quickly.',
      overview: 'A website build was requested with unspecified timeline and design criteria.',
      objectives: ['To be confirmed'],
      constraints: ['To be confirmed'],
      deadline: 'To be confirmed',
      responsibilities: 'To be confirmed',
      mode: 'DEMO',
      modelUsed: 'demo-heuristic-engine-v1',
      confirmedRequirements: [
        { id: 'c1', requirement: 'Build a website', sourcePhrase: 'website', category: 'Platform', explanation: 'Explicitly requested.' }
      ],
      unclearRequirements: [
        { id: 'u1', requirement: 'Define "modern"', sourcePhrase: 'modern', ambiguityReason: 'Subjective aesthetic term.' }
      ],
      missingRequirements: [
        { id: 'm1', topic: 'Target Audience', description: 'No user persona specified.', priority: 'HIGH' }
      ],
      deliverables: [
        { id: 'd1', title: 'Website Architecture & Wireframe Sign-off', description: 'Based on website request', completed: false }
      ],
      clientQuestions: [
        { id: 'q1', question: 'What target launch date does "quickly" mean?', priority: 'HIGH', relatedTopic: 'Timeline' }
      ]
    };
    briefReadyApi.analyseDemo.mockResolvedValue(demoPayload);
    briefReadyApi.createProject.mockResolvedValue({ ...demoPayload, id: 42 });

    render(
      <MemoryRouter future={routerFuture}>
        <WorkspacePage />
      </MemoryRouter>
    );

    await waitFor(() => expect(briefReadyApi.getHealth).toHaveBeenCalled());

    // Empty validation check
    fireEvent.click(screen.getByRole('button', { name: /Analyse Request/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Please paste or enter a project request/i);

    // Load sample and analyse
    fireEvent.click(screen.getByRole('button', { name: /Load Sample Request/i }));
    fireEvent.click(screen.getByRole('button', { name: /Analyse Request/i }));

    await waitFor(() => expect(briefReadyApi.analyseDemo).toHaveBeenCalledTimes(1));
    expect(screen.getByTestId('demo-result-banner')).toBeInTheDocument();
    expect(screen.getByTestId('confirmed-requirements-section')).toHaveTextContent('Build a website');
    expect(screen.getByTestId('unclear-requirements-section')).toHaveTextContent('Define "modern"');
    expect(screen.getByTestId('missing-requirements-section')).toHaveTextContent('Target Audience');

    // Save brief
    fireEvent.click(screen.getByRole('button', { name: /Save Brief/i }));
    await waitFor(() => expect(briefReadyApi.createProject).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(screen.getByRole('button', { name: /Update Saved Brief/i })).toBeInTheDocument());

    // Clear resets brief & input
    fireEvent.click(screen.getByRole('button', { name: /^Clear$/i }));
    expect(screen.queryByTestId('demo-result-banner')).not.toBeInTheDocument();
  });

  it('shows API error banner with honest demo fallback when live AI fails', async () => {
    briefReadyApi.getHealth.mockResolvedValue({
      status: 'UP',
      aiConfigured: true,
      model: 'gemini-3.8-flash'
    });
    briefReadyApi.analyseRequest.mockRejectedValue({
      response: {
        status: 503,
        data: {
          code: 'AI_KEY_MISSING',
          message: 'GEMINI_API_KEY is not configured.',
          demoAvailable: true
        }
      }
    });
    briefReadyApi.analyseDemo.mockResolvedValue({
      projectTitle: 'Website — Scoping Brief',
      originalRequest: 'Build a modern website quickly.',
      overview: 'Demo overview',
      objectives: ['To be confirmed'],
      constraints: ['To be confirmed'],
      deadline: 'To be confirmed',
      responsibilities: 'To be confirmed',
      mode: 'DEMO',
      modelUsed: 'demo-heuristic-engine-v1',
      confirmedRequirements: [],
      unclearRequirements: [],
      missingRequirements: [],
      deliverables: [],
      clientQuestions: []
    });

    render(
      <MemoryRouter future={routerFuture}>
        <WorkspacePage />
      </MemoryRouter>
    );

    await waitFor(() => expect(briefReadyApi.getHealth).toHaveBeenCalled());
    fireEvent.change(screen.getByLabelText(/Project Request Input/i), {
      target: { value: 'Build a modern website quickly.' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Analyse Request/i }));

    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('AI_KEY_MISSING'));
    fireEvent.click(screen.getByRole('button', { name: /Run Clearly Labelled Demo Mode/i }));
    await waitFor(() => expect(briefReadyApi.analyseDemo).toHaveBeenCalledTimes(1));
    expect(screen.getByTestId('demo-result-banner')).toBeInTheDocument();
  });
});

describe('EditableBriefPanel', () => {
  it('allows editing brief fields and adding constraints', () => {
    const Wrapper = () => {
      const [brief, setBrief] = React.useState({
        projectTitle: 'Initial Title',
        overview: 'Initial Overview',
        deadline: 'To be confirmed',
        responsibilities: 'To be confirmed',
        objectives: ['Launch MVP'],
        confirmedRequirements: [],
        constraints: ['To be confirmed']
      });
      return (
        <EditableBriefPanel
          brief={brief}
          onUpdateBrief={setBrief}
          onSaveProject={vi.fn()}
          isSaving={false}
          savedProjectId={null}
        />
      );
    };

    render(<Wrapper />);
    const titleInput = screen.getByLabelText(/Project Title/i);
    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });
    expect(titleInput).toHaveValue('Updated Title');

    fireEvent.change(screen.getByPlaceholderText(/Add a constraint/i), {
      target: { value: 'Must comply with WCAG AA' }
    });
    const addButtons = screen.getAllByRole('button', { name: /Add/i });
    fireEvent.click(addButtons[addButtons.length - 1]);
    expect(screen.getByDisplayValue('Must comply with WCAG AA')).toBeInTheDocument();
  });
});

describe('SavedProjectsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('lists saved briefs and deletes one', async () => {
    briefReadyApi.getHealth.mockResolvedValue({ status: 'UP', aiConfigured: false, model: 'gemini-3.8-flash' });
    briefReadyApi.listProjects.mockResolvedValue([
      {
        id: 10,
        projectTitle: 'Saved Portal Brief',
        overview: 'Dental portal summary',
        deadline: 'To be confirmed',
        mode: 'DEMO',
        updatedAt: '2026-12-07T06:00:00Z'
      }
    ]);
    briefReadyApi.deleteProject.mockResolvedValue(undefined);

    render(
      <MemoryRouter future={routerFuture}>
        <SavedProjectsPage />
      </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText('Saved Portal Brief')).toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: /Delete/i }));
    await waitFor(() => expect(briefReadyApi.deleteProject).toHaveBeenCalledWith(10));
    expect(screen.queryByText('Saved Portal Brief')).not.toBeInTheDocument();
  });
});
