import { useEffect, useMemo, useState, lazy, Suspense } from 'react';
import { ALGORITHMS, DEFAULT_VALUES, parseValues, buildSortingSteps } from '../data/dsaAlgorithms.js';
import '../styles/dsa-visualizer.css';
import DSASearchVisualizer from '../components/DSASearchVisualizer.jsx';
const DSAStackQueue = lazy(() => import('../components/DSAStackQueue.jsx'));
const DSALinkedList = lazy(() => import('../components/DSALinkedList.jsx'));
const DSATrees = lazy(() => import('../components/DSATrees.jsx'));
const DSAGraphs = lazy(() => import('../components/DSAGraphs.jsx'));
const DSARecursion = lazy(() => import('../components/DSARecursion.jsx'));

function SortingChart({ step }) {
  const { values, active, sorted, range, type } = step;
  const high = Math.max(0, ...values), low = Math.min(0, ...values);
  const scale = high - low || 1;
  const base = (high / scale) * 100;
  return (
    <div className="cb-dsa-chart-scroll">
      <div className="cb-dsa-chart" role="img" aria-label={`Array: ${values.join(', ')}. ${step.message}`}
        style={{ minWidth: Math.max(280, values.length * 34) }}>
        {values.map((value, i) => {
          const selected = active.includes(i);
          const color = sorted.includes(i) ? 'sorted' : selected ? (type === 'write' ? 'write' : 'compare') : 'idle';
          const height = Math.max(1.3, Math.abs(value) / scale * 100);
          const top = value >= 0 ? Math.max(0, base - height) : Math.min(98.7, base);
          return (
            <div key={i} className={'cb-dsa-column' + (range && i >= range[0] && i <= range[1] ? ' in-range' : '')}>
              <span className="cb-dsa-value">{value}</span>
              <div className="cb-dsa-track">
                <span className="cb-dsa-zero" style={{ top: `${base}%` }} />
                <div className={`cb-dsa-bar ${color}`} style={{ top: `${top}%`, height: `${height}%` }} />
              </div>
              <span className="cb-dsa-index">{i}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SortingVisualizer() {
  const [algorithm, setAlgorithm] = useState('bubble');
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [draft, setDraft] = useState(DEFAULT_VALUES.join(', '));
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(5);
  const [error, setError] = useState('');
  const steps = useMemo(() => buildSortingSteps(algorithm, values), [algorithm, values]);
  const last = steps.length - 1;
  const step = steps[Math.min(position, last)];
  const meta = ALGORITHMS[algorithm];
  const complete = position >= last;
  useEffect(() => {
    if (!playing || complete) return;
    const timer = window.setTimeout(() => {
      setPosition(p => Math.min(last, p + 1));
    }, 1250 - speed * 110);
    return () => window.clearTimeout(timer);
  }, [playing, complete, position, speed, last]);
  useEffect(() => { if (complete) setPlaying(false); }, [complete]);

  function selectAlgorithm(id) { setPlaying(false); setPosition(0); setAlgorithm(id); }
  function reset() { setPlaying(false); setPosition(0); }
  function replaceArray(next) {
    setPlaying(false); setPosition(0); setValues(next); setDraft(next.join(', ')); setError('');
  }
  function applyArray(event) {
    event.preventDefault();
    try { replaceArray(parseValues(draft)); } catch (err) { setError(err.message); }
  }
  function playPause() {
    if (playing) { setPlaying(false); return; }
    if (complete) setPosition(0);
    setPlaying(true);
  }
  function seek(index) { setPlaying(false); setPosition(Math.max(0, Math.min(last, index))); }

  return (
    <section>
      <div className="cb-dsa-tabs" aria-label="Sorting algorithm">
        {Object.entries(ALGORITHMS).map(([id, item]) => (
          <button key={id} type="button" aria-pressed={algorithm === id}
            className={algorithm === id ? 'selected' : ''} onClick={() => selectAlgorithm(id)}>{item.name}</button>
        ))}
      </div>
      <div className="cb-dsa-card">
        <form className="cb-dsa-input" onSubmit={applyArray}>
          <label htmlFor="cb-dsa-values">Array values</label>
          <div className="cb-dsa-input-row">
            <input id="cb-dsa-values" value={draft} maxLength={160} spellCheck={false}
              onChange={e => { setDraft(e.target.value); setError(''); }} aria-invalid={Boolean(error)} />
            <button className="primary" type="submit">Apply array</button>
            <button type="button" onClick={() => replaceArray(Array.from({ length: values.length }, () => 5 + Math.floor(Math.random() * 95)))}>Randomize</button>
          </div>
          <p className="cb-dsa-hint">2–24 integers, from −999 to 999. Separate with commas or spaces.</p>
          {error && <p className="cb-dsa-error" role="alert">{error}</p>}
        </form>
        <div className="cb-dsa-chart-header"><h2>{meta.name}</h2><span>{complete ? 'Complete' : playing ? 'Playing' : 'Paused'}</span></div>
        <SortingChart step={step} />
        <div className="cb-dsa-legend">
          {['idle', 'compare', 'write', 'sorted'].map((kind, i) => <span key={kind}><i className={kind} />{['Unsorted', 'Compare / focus', 'Write / swap', 'Final position'][i]}</span>)}
        </div>
        <p className="cb-dsa-message" aria-live={playing ? 'off' : 'polite'}>{step.message}</p>
        <div className="cb-dsa-metrics">
          {[[step.comparisons, 'Comparisons'], [step.writes, 'Array writes'], [step.swaps, 'Swaps'], [`${position} / ${last}`, 'Step']].map(([v, label]) => <div key={label}><small>{label}</small><strong>{v}</strong></div>)}
        </div>
        <label className="cb-dsa-range">Timeline
          <input type="range" min="0" max={last} value={position} onChange={e => seek(Number(e.target.value))} />
        </label>
        <div className="cb-dsa-controls">
          <button type="button" className="primary" onClick={playPause}>{playing ? 'Pause' : complete ? 'Replay' : 'Play'}</button>
          <button type="button" disabled={position === 0} onClick={() => seek(position - 1)}>Previous</button>
          <button type="button" disabled={complete} onClick={() => seek(position + 1)}>Next</button>
          <button type="button" onClick={reset}>Reset</button>
          <label className="cb-dsa-speed">Speed: {speed}/10<input type="range" min="1" max="10" value={speed} onChange={e => setSpeed(Number(e.target.value))} /></label>
        </div>
      </div>
      <div className="cb-dsa-details">
        <article className="cb-dsa-card">
          <h2>How it works</h2><p>{meta.description}</p>
          <dl>
            <div><dt>Best case</dt><dd>{meta.best}</dd></div>
            <div><dt>Average case</dt><dd>{meta.average}</dd></div>
            <div><dt>Worst case</dt><dd>{meta.worst}</dd></div>
            <div><dt>Auxiliary space</dt><dd>{meta.space}</dd></div>
            <div><dt>Stable</dt><dd>{meta.stable}</dd></div>
          </dl>
          <p className="cb-dsa-hint">Complexities describe the sorting algorithm, not the extra memory used to record visualization steps. Array writes count writes to the main array; temporary copies are excluded.</p>
        </article>
        <article className="cb-dsa-card"><h2>Pseudocode</h2><pre>{meta.code}</pre></article>
      </div>
    </section>
  );
}

export default function DSAVisualizer() {
  const [category, setCategory] = useState('sorting');
  return (
    <section className="page-content cb-dsa">
      <header className="cb-dsa-header">
        <h1>DSA Visualizer</h1>
        <p>Learn algorithms one operation at a time.</p>
      </header>
      <div className="cb-dsa-tabs" aria-label="Algorithm category">
        <button type="button" aria-pressed={category === 'sorting'} className={category === 'sorting' ? 'selected' : ''} onClick={() => setCategory('sorting')}>Sorting</button>
        <button type="button" aria-pressed={category === 'searching'} className={category === 'searching' ? 'selected' : ''} onClick={() => setCategory('searching')}>Searching</button>
        <button type="button" aria-pressed={category === 'structures'} className={category === 'structures' ? 'selected' : ''} onClick={() => setCategory('structures')}>Stack &amp; Queue</button>
        <button type="button" aria-pressed={category === 'linked'} className={category === 'linked' ? 'selected' : ''} onClick={() => setCategory('linked')}>Linked List</button>
        <button type="button" aria-pressed={category === 'trees'} className={category === 'trees' ? 'selected' : ''} onClick={() => setCategory('trees')}>Trees</button>
        <button type="button" aria-pressed={category === 'graphs'} className={category === 'graphs' ? 'selected' : ''} onClick={() => setCategory('graphs')}>Graphs</button>
        <button type="button" aria-pressed={category === 'recursion'} className={category === 'recursion' ? 'selected' : ''} onClick={() => setCategory('recursion')}>Recursion</button>
      </div>
      {category === 'sorting' ? <SortingVisualizer /> : category === 'searching' ? <DSASearchVisualizer /> : category === 'structures' ? <Suspense fallback={<p>Loading Stack &amp; Queue…</p>}><DSAStackQueue /></Suspense> : category === 'linked' ? <Suspense fallback={<p>Loading Linked List…</p>}><DSALinkedList /></Suspense> : category === 'trees' ? <Suspense fallback={<p>Loading Trees…</p>}><DSATrees /></Suspense> : category === 'graphs' ? <Suspense fallback={<p>Loading Graphs…</p>}><DSAGraphs /></Suspense> : <Suspense fallback={<p>Loading Recursion…</p>}><DSARecursion /></Suspense>}
    </section>
  );
}
