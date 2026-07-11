import React from 'react';

function ProbabilityGraph() {
  return (
    <div className="concept-visual probability-graph" role="img" aria-label="A language model gives a useful next word a much higher score than a random word">
      <div className="graph-row"><span>Useful next word</span><i><b className="score-high" /></i><em>86%</em></div>
      <div className="graph-row"><span>Possible word</span><i><b className="score-mid" /></i><em>48%</em></div>
      <div className="graph-row"><span>Random word</span><i><b className="score-low" /></i><em>14%</em></div>
      <p>It predicts one small piece, adds it to the context, then repeats.</p>
    </div>
  );
}

function RagFlow() {
  const steps = [
    ['Question', 'What you ask'],
    ['Search', 'Find useful pages'],
    ['Context', 'Keep the best parts'],
    ['Answer', 'Respond with evidence']
  ];
  return (
    <div className="concept-visual" role="img" aria-label="RAG searches documents for useful context before generating an answer">
      <ol className="concept-flow">
        {steps.map(([title, detail], index) => (
          <li key={title}>
            <span className="flow-index">{index + 1}</span>
            <strong>{title}</strong>
            <small>{detail}</small>
            {index < steps.length - 1 && <span className="flow-arrow" aria-hidden="true">&rarr;</span>}
          </li>
        ))}
      </ol>
      <p>The model answers from the information you gave it, not memory alone.</p>
    </div>
  );
}

function AgentLoop() {
  const steps = [
    ['Plan', 'Choose the next move'],
    ['Use a tool', 'Search, calculate, or call an app'],
    ['Check', 'Did it work?'],
    ['Remember', 'Keep what matters']
  ];
  return (
    <div className="concept-visual" role="img" aria-label="An AI agent plans, uses a tool, checks the result, remembers useful context, and repeats">
      <div className="agent-loop">
        <span className="loop-core">Goal</span>
        {steps.map(([title, detail], index) => (
          <div className={`loop-step loop-step-${index + 1}`} key={title}>
            <strong>{title}</strong>
            <small>{detail}</small>
          </div>
        ))}
      </div>
      <p>An agent keeps looping until the goal is complete or a safety rule stops it.</p>
    </div>
  );
}

const concepts = [
  ['01', 'How an LLM chooses what comes next', 'A model scores many possible next words and continues with the best fit.', ProbabilityGraph],
  ['02', 'How RAG turns documents into answers', 'Retrieval adds relevant source material before the model starts writing.', RagFlow],
  ['03', 'How an AI agent completes a task', 'Agents combine a goal, tools, memory, and checks in a controlled loop.', AgentLoop]
];

export function VisualLearning() {
  return (
    <section className="section visual-learning" id="visual-learning" aria-labelledby="visual-title">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">Visual Learning</p>
          <h2 id="visual-title">Diagrams, system maps, and workflows before equations.</h2>
          <p>See what the system is doing in plain language, then connect each idea to the technical terms used by builders.</p>
        </div>
        <div className="visual-grid">
          {concepts.map(([number, title, text, Graph]) => (
            <article className="visual-card" key={title}>
              <span className="concept-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <Graph />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
