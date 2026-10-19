/* @ds-bundle: {"format":4,"namespace":"OncoTrainerDS","components":[{"name":"Button"},{"name":"IconButton"},{"name":"TierBadge"},{"name":"StatusChip"},{"name":"DrugChip"},{"name":"TrialCard"},{"name":"AnswerOption"},{"name":"FeedbackPanel"},{"name":"Flashcard"},{"name":"AlgorithmNode"},{"name":"BranchLabel"},{"name":"AlgorithmConnector"},{"name":"ProgressBar"},{"name":"CaseStepper"},{"name":"StreakPill"},{"name":"XpPill"},{"name":"LevelBadge"},{"name":"TabBar"},{"name":"SearchField"},{"name":"FilterChip"},{"name":"Toggle"},{"name":"Select"},{"name":"EmptyState"},{"name":"Toast"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); }
    return out.join(' ');
  }

  /* Line icons copied from the Stitch export (square caps, miter joins). */
  var PATHS = {
    check: [{ d: 'M5 13l4 4L19 7' }],
    clock: [{ circle: true }, { d: 'M12 7v5l3 3' }],
    alert: [{ d: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' }],
    bookmark: [{ d: 'M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z' }],
    share: [{ d: 'M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z' }],
    info: [{ circle: true }, { d: 'M12 8v.01M12 11v5' }],
    external: [{ d: 'M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14' }],
    search: [{ d: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' }],
    chevron: [{ d: 'M19 9l-7 7-7-7' }],
    bolt: [{ d: 'M13 10V3L4 14h7v7l9-11h-7z' }],
    doc: [{ d: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' }],
    home: [{ d: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' }],
    book: [{ d: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' }],
    clipboard: [{ d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' }],
    flask: [{ d: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z' }],
    user: [{ d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' }],
    arrowDown: [{ fillPath: 'M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z' }]
  };

  function Icon(props) {
    var name = props.name, size = props.size;
    var parts = PATHS[name] || [];
    var cls = cx('ot-ico', size === 'sm' && 'ot-ico-sm', size === 'md' && 'ot-ico-md', props.className);
    if (parts.length && parts[0].fillPath) {
      return h('svg', { className: cls, viewBox: '0 0 20 20', fill: 'currentColor', 'aria-hidden': 'true' }, h('path', { d: parts[0].fillPath }));
    }
    var sw = props.strokeWidth || 1.8;
    return h('svg', { className: cls, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'aria-hidden': 'true' },
      parts.map(function (p, i) {
        return p.circle
          ? h('circle', { key: i, cx: 12, cy: 12, r: 9, strokeWidth: sw })
          : h('path', { key: i, d: p.d, strokeWidth: sw, strokeLinecap: 'square', strokeLinejoin: 'miter' });
      }));
  }

  /* ---------- Actions ---------- */

  function Button(props) {
    var variant = props.variant || 'primary';
    return h('button', {
      type: props.type || 'button',
      className: cx('ot', 'ot-btn', 'ot-btn-' + variant, props.block && 'ot-btn-block', props.className),
      disabled: props.disabled,
      onClick: props.onClick
    }, props.icon ? h(Icon, { name: props.icon }) : null, props.children);
  }

  function IconButton(props) {
    return h('button', {
      type: 'button',
      className: cx('ot', 'ot-iconbtn', props.className),
      'aria-label': props.children ? undefined : props.label,
      title: props.label,
      onClick: props.onClick
    }, h(Icon, { name: props.icon }), props.children ? h('span', null, props.children) : null);
  }

  /* ---------- Badges ---------- */

  var TIER_LABELS = { 1: 'Tier 1: Óptimo', 2: 'Tier 2: Intermedio', 3: 'Tier 3: Restringido' };

  function TierBadge(props) {
    var tier = props.tier || 1;
    return h('span', { className: cx('ot', 'ot-tier', 'ot-tier-' + tier, props.className) },
      h('span', { className: 'ot-tier-dot', 'aria-hidden': 'true' }),
      props.children || TIER_LABELS[tier]);
  }

  var STATUS = {
    aprobado: { icon: 'check', label: 'Aprobado' },
    revision: { icon: 'clock', label: 'En revisión' },
    disputa: { icon: 'alert', label: 'En disputa' }
  };

  function StatusChip(props) {
    var s = STATUS[props.status || 'aprobado'];
    return h('span', { className: cx('ot', 'ot-status', 'ot-status-' + (props.status || 'aprobado'), props.className) },
      h(Icon, { name: s.icon, strokeWidth: 2 }), props.children || s.label);
  }

  function DrugChip(props) {
    return h('button', { type: 'button', className: cx('ot', 'ot-drug', props.className), onClick: props.onClick },
      h('span', { className: 'ot-drug-name' }, props.name),
      props.family ? h('span', { className: cx('ot-drug-fam', props.emphasis ? 'ot-drug-fam-brand' : 'ot-drug-fam-neutral') }, props.family) : null);
  }

  /* ---------- Evidence ---------- */

  function TrialCard(props) {
    var arms = props.arms || [];
    var stats = props.stats || [];
    return h('article', { className: cx('ot', 'ot-card', 'ot-trial', props.className) },
      h('div', { className: 'ot-trial-head' },
        h('div', null,
          h('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
            h('span', { className: 'ot-trial-name' }, props.name),
            props.year ? h('span', { className: 'ot-tag ot-tnum' }, props.year) : null),
          props.title ? h('p', { className: 'ot-trial-title' }, props.title) : null),
        props.design ? h('span', { className: 'ot-tag ot-tnum' }, props.design) : null),
      arms.length ? h('div', { className: 'ot-trial-arms' }, arms.map(function (a, i) {
        return h('div', { key: i, className: 'ot-cell' },
          h('span', { className: 'ot-cell-label' }, a.label),
          h('span', { className: 'ot-cell-value' }, a.value));
      })) : null,
      h('div', { className: 'ot-stats' },
        props.endpoint ? h('div', { className: 'ot-stat' },
          h('span', { className: 'ot-stat-k', style: { fontWeight: 500 } }, 'Objetivo primario:'),
          h('span', { className: 'ot-stat-v', style: { fontFamily: 'var(--font-sans)' } }, props.endpoint)) : null,
        props.hr ? h('div', { className: 'ot-stat ot-stat-sep' },
          h('span', { className: 'ot-stat-k' }, 'Hazard Ratio (HR):'),
          h('span', { className: 'ot-stat-hr ot-tnum' }, props.hr, props.ci ? h('span', { className: 'ot-stat-k', style: { fontSize: 12, fontWeight: 400, fontFamily: 'var(--font-sans)' } }, ' (IC 95%: ' + props.ci + ')') : null)) : null,
        stats.map(function (s, i) {
          return h('div', { key: i, className: 'ot-stat' },
            h('span', { className: 'ot-stat-k' }, s.label),
            h('span', { className: 'ot-stat-v ot-tnum' }, s.value));
        })),
      (props.citation || props.doi) ? h('div', { className: 'ot-trial-foot' },
        h('span', { className: 'ot-cite' }, props.citation),
        props.doi ? h('a', { className: 'ot-link', href: 'https://doi.org/' + props.doi, target: '_blank', rel: 'noopener noreferrer' },
          h('span', null, 'doi:' + props.doi), h(Icon, { name: 'external', size: 'sm', strokeWidth: 2 })) : null) : null);
  }

  /* ---------- Questions ---------- */

  var OPTION_TAGS = { selected: 'Seleccionada', correct: 'Correcta', incorrect: 'Incorrecta' };

  function AnswerOption(props) {
    var state = props.state || 'default';
    var interactive = state === 'default' || state === 'selected';
    return h(interactive ? 'button' : 'div', {
      type: interactive ? 'button' : undefined,
      className: cx('ot', 'ot-opt', state !== 'default' && 'ot-opt-' + state, props.className),
      'aria-pressed': interactive ? state === 'selected' : undefined,
      onClick: interactive ? props.onClick : undefined
    },
      h('span', { className: 'ot-opt-letter' }, props.letter),
      h('span', { className: 'ot-opt-text' }, props.children),
      OPTION_TAGS[state] ? h('span', { className: 'ot-opt-tag' }, OPTION_TAGS[state]) : null);
  }

  function FeedbackPanel(props) {
    var ok = props.correct !== false;
    var others = props.others || [];
    var evidence = props.evidence || [];
    return h('section', { className: cx('ot', 'ot-fb', ok ? 'ot-fb-ok' : 'ot-fb-bad', props.className) },
      h('div', { className: 'ot-fb-verdict' },
        h('span', { className: 'ot-fb-title' },
          h(Icon, { name: ok ? 'check' : 'alert', size: 'md', strokeWidth: 2.2 }),
          props.verdict || (ok ? 'Respuesta Correcta' : 'Respuesta Incorrecta'),
          props.xp ? ' (+' + props.xp + ' XP)' : null),
        props.guideline ? h('span', { className: 'ot-fb-guide' }, props.guideline) : null),
      h('div', { className: 'ot-fb-body' },
        props.rationale ? h('div', null,
          h('div', { className: 'ot-label', style: { marginBottom: 4 } }, 'Justificación clínica'),
          h('p', { className: 'ot-fb-rationale' }, props.rationale)) : null,
        others.length ? h('div', { className: 'ot-fb-sect' },
          h('div', { className: 'ot-label' }, 'Por qué no las otras opciones'),
          others.map(function (o, i) {
            return h('p', { key: i, className: 'ot-fb-other' }, h('strong', null, 'Opción ' + o.letter + ':'), ' ', o.text);
          })) : null,
        (evidence.length || props.onReport) ? h('div', { className: 'ot-fb-sect ot-fb-ev' },
          h('div', { className: 'ot-fb-ev-links' },
            h('span', null, 'Evidencia:'),
            evidence.map(function (e, i) {
              return h('a', { key: i, className: 'ot-link', href: e.href || '#', target: '_blank', rel: 'noopener noreferrer' }, e.label);
            })),
          props.onReport ? h('button', { type: 'button', className: 'ot-fb-report', onClick: props.onReport }, 'Reportar errata') : null) : null));
  }

  /* ---------- Study ---------- */

  var RATINGS = [
    { key: 'again', label: 'Otra vez' },
    { key: 'hard', label: 'Difícil' },
    { key: 'good', label: 'Bien' },
    { key: 'easy', label: 'Fácil' }
  ];

  function Flashcard(props) {
    var back = props.side === 'back';
    var intervals = props.intervals || { again: '< 10 min', hard: '2 días', good: '5 días', easy: '12 días' };
    if (!back) {
      return h('article', { className: cx('ot', 'ot-card', 'ot-flash', props.className) },
        h('div', { className: 'ot-flash-head' },
          h('span', { className: 'ot-flash-kind' }, 'Anverso · ' + (props.category || '')),
          props.cardId ? h('span', { className: 'ot-flash-id' }, 'Card #' + props.cardId) : null),
        h('div', null,
          h('span', { className: 'ot-label', style: { color: 'var(--ink-secondary)' } }, 'Pregunta de recuerdo activo'),
          h('p', { className: 'ot-flash-q' }, props.question)),
        h('button', { type: 'button', className: 'ot-flash-flip', onClick: props.onFlip }, 'Tocar para voltear tarjeta ↺'));
    }
    return h('article', { className: cx('ot', 'ot-card', 'ot-flash', 'ot-flash-back', props.className) },
      h('div', { className: 'ot-flash-head' },
        h('span', { className: 'ot-flash-kind' }, 'Reverso · Respuesta'),
        h('span', { className: 'ot-flash-sol' }, 'Solución')),
      h('div', { className: 'ot-flash-ans' },
        h('p', { className: 'ot-flash-ans-main' }, props.answer),
        props.detail ? h('p', { className: 'ot-flash-ans-detail' }, props.detail) : null),
      h('div', null,
        h('div', { className: 'ot-label', style: { fontSize: 10, marginBottom: 6 } }, 'Evaluar dificultad de recuerdo'),
        h('div', { className: 'ot-rate' }, RATINGS.map(function (r) {
          return h('button', {
            key: r.key, type: 'button', className: 'ot-rate-btn ot-rate-' + r.key,
            onClick: props.onRate ? function () { props.onRate(r.key); } : undefined
          }, h('span', { className: 'ot-rate-name' }, r.label), h('span', { className: 'ot-rate-int' }, intervals[r.key]));
        }))));
  }

  /* ---------- Algorithm ---------- */

  function AlgorithmNode(props) {
    var kind = props.kind || 'outcome';
    if (kind === 'decision') {
      return h('div', { className: cx('ot', 'ot-diamond-wrap', props.className) },
        h('div', { className: 'ot-diamond' },
          h('div', { className: 'ot-diamond-in' },
            props.kicker ? h('span', { className: 'ot-node-kicker', style: { fontSize: 9 } }, props.kicker) : null,
            h('span', { className: 'ot-node-title' }, props.title),
            props.sub ? h('span', { className: 'ot-node-kicker', style: { fontSize: 9, textTransform: 'none', color: 'var(--ink-secondary)', marginTop: 2 } }, props.sub) : null)));
    }
    return h('div', { className: cx('ot', 'ot-node', 'ot-node-' + kind, props.isNew && 'ot-node-new', props.className) },
      props.isNew ? h('span', { className: 'ot-node-flag' }, props.newLabel || 'Nuevo') : null,
      props.kicker ? h('span', { className: 'ot-node-kicker' }, props.kicker) : null,
      h('div', { className: 'ot-node-title' }, props.title),
      props.sub ? h('div', { className: 'ot-node-sub' }, props.sub) : null,
      props.reference ? h('div', { className: 'ot-node-ref' }, props.reference) : null);
  }

  function BranchLabel(props) {
    return h('span', { className: cx('ot', 'ot-branch', 'ot-branch-' + (props.tone || 'yes'), props.className) }, props.children);
  }

  function AlgorithmConnector(props) {
    return h('div', { className: cx('ot', 'ot-conn', props.className), 'aria-hidden': 'true' },
      h('div', { className: 'ot-conn-line', style: props.length ? { height: props.length } : undefined }),
      h(Icon, { name: 'arrowDown', className: 'ot-ico', size: undefined }));
  }

  /* ---------- Progress & gamification ---------- */

  function ProgressBar(props) {
    var value = Math.max(0, Math.min(100, props.value || 0));
    var marks = props.marks || [];
    return h('div', { className: cx('ot', 'ot-prog', props.className) },
      h('div', { className: 'ot-prog-top' },
        h('span', { className: 'ot-prog-label' }, props.label),
        h('span', { className: 'ot-prog-pct ot-tnum' }, value + '% completado')),
      h('div', { className: 'ot-prog-track', role: 'progressbar', 'aria-valuenow': value, 'aria-valuemin': 0, 'aria-valuemax': 100 },
        h('div', { className: 'ot-prog-fill', style: { width: value + '%' } })),
      marks.length ? h('div', { className: 'ot-prog-marks' }, marks.map(function (m, i) {
        return h('span', { key: i, className: m.current ? 'ot-on' : undefined }, m.label);
      })) : null);
  }

  function CaseStepper(props) {
    var total = props.total || 5, current = props.current || 1;
    var items = [];
    for (var i = 1; i <= total; i++) {
      if (i > 1) items.push(h('div', { key: 'b' + i, className: cx('ot-step-bar', i <= current && 'ot-step-bar-done') }));
      items.push(h('div', { key: 's' + i, className: cx('ot-step', i <= current ? 'ot-step-done' : 'ot-step-todo') }, i));
    }
    return h('div', { className: cx('ot', 'ot-steps', props.className), 'aria-label': 'Caso ' + current + ' de ' + total }, items);
  }

  function StreakPill(props) {
    return h('span', { className: cx('ot', 'ot-pill', 'ot-pill-streak', props.className) },
      h(Icon, { name: 'bolt', strokeWidth: 2, className: 'ot-ico' }),
      h('span', { className: 'ot-mono ot-tnum' }, props.days + ' días de racha'));
  }

  function XpPill(props) {
    return h('span', { className: cx('ot', 'ot-pill', 'ot-pill-xp', props.className) },
      h('span', { className: 'ot-pill-xp-tag' }, 'XP'),
      h('span', { className: 'ot-mono ot-tnum' }, props.points + ' pts'));
  }

  function LevelBadge(props) {
    return h('span', { className: cx('ot', 'ot-pill', 'ot-pill-level', props.className) },
      props.code ? h('span', { className: 'ot-pill-level-code' }, props.code) : null,
      props.code ? h('span', { className: 'ot-pill-level-sep', 'aria-hidden': 'true' }, '|') : null,
      h('span', null, props.level));
  }

  /* ---------- Navigation ---------- */

  var TABS = [
    { key: 'inicio', label: 'Inicio', icon: 'home' },
    { key: 'aprender', label: 'Aprender', icon: 'book' },
    { key: 'practicar', label: 'Practicar', icon: 'clipboard' },
    { key: 'farmacos', label: 'Fármacos', icon: 'flask' },
    { key: 'perfil', label: 'Perfil', icon: 'user' }
  ];

  function TabBar(props) {
    var active = props.active || 'inicio';
    return h('nav', { className: cx('ot', 'ot-tabs', props.className), 'aria-label': 'Navegación principal' },
      TABS.map(function (t) {
        var on = t.key === active;
        return h('button', {
          key: t.key, type: 'button', className: cx('ot-tab', on && 'ot-tab-on'),
          'aria-current': on ? 'page' : undefined,
          onClick: props.onChange ? function () { props.onChange(t.key); } : undefined
        }, h(Icon, { name: t.icon, size: 'md', strokeWidth: on ? 2 : 1.8 }), h('span', { className: 'ot-tab-name' }, t.label));
      }));
  }

  /* ---------- Inputs ---------- */

  function SearchField(props) {
    var id = props.id || 'ot-search';
    return h('div', { className: cx('ot', 'ot-field', props.className) },
      props.label ? h('label', { className: 'ot-field-label', htmlFor: id }, props.label) : null,
      h('div', { className: 'ot-search' },
        h(Icon, { name: 'search', strokeWidth: 2 }),
        h('input', { id: id, type: 'search', className: 'ot-input', placeholder: props.placeholder, value: props.value, defaultValue: props.defaultValue, onChange: props.onChange })));
  }

  function FilterChip(props) {
    return h('button', {
      type: 'button', className: cx('ot', 'ot-filter', props.selected && 'ot-filter-on', props.className),
      'aria-pressed': !!props.selected, onClick: props.onClick
    }, props.children);
  }

  function Toggle(props) {
    return h('div', { className: cx('ot', 'ot-field', props.className) },
      props.label ? h('span', { className: 'ot-field-label', style: { fontSize: 11 } }, props.label) : null,
      h('div', { className: 'ot-toggle-row' },
        h('button', {
          type: 'button', role: 'switch', 'aria-checked': !!props.on, 'aria-label': props.label,
          className: cx('ot-toggle', props.on && 'ot-toggle-on'), onClick: props.onChange ? function () { props.onChange(!props.on); } : undefined
        }, h('span', { className: 'ot-toggle-knob' })),
        props.hint ? h('span', { className: 'ot-toggle-hint' }, props.hint) : null));
  }

  function Select(props) {
    var id = props.id || 'ot-select';
    return h('div', { className: cx('ot', 'ot-field', props.className) },
      props.label ? h('label', { className: 'ot-field-label', htmlFor: id, style: { fontSize: 11 } }, props.label) : null,
      h('div', { className: 'ot-select' },
        h('select', { id: id, className: 'ot-input', value: props.value, defaultValue: props.defaultValue, onChange: props.onChange },
          (props.options || []).map(function (o) { return h('option', { key: o, value: o }, o); })),
        h(Icon, { name: 'chevron', strokeWidth: 2 })));
  }

  /* ---------- System feedback ---------- */

  function EmptyState(props) {
    return h('div', { className: cx('ot', 'ot-card', 'ot-empty', props.className) },
      h('div', { className: 'ot-empty-ico' }, h(Icon, { name: props.icon || 'doc', size: 'md' })),
      h('h3', { className: 'ot-empty-title' }, props.title),
      props.body ? h('p', { className: 'ot-empty-body' }, props.body) : null,
      props.actionLabel ? h(Button, { variant: 'secondary', onClick: props.onAction }, props.actionLabel) : null);
  }

  function Toast(props) {
    var tone = props.tone || 'success';
    return h('div', { className: cx('ot', 'ot-toast', 'ot-toast-' + tone, props.className), role: tone === 'alert' ? 'alert' : 'status' },
      h('span', { className: 'ot-toast-msg' }, h(Icon, { name: tone === 'alert' ? 'alert' : 'check', strokeWidth: 2 }), props.children),
      props.actionLabel ? h('button', { type: 'button', className: 'ot-toast-act', onClick: props.onAction }, props.actionLabel) : null);
  }

  window.OncoTrainerDS = {
    Button: Button, IconButton: IconButton, TierBadge: TierBadge, StatusChip: StatusChip, DrugChip: DrugChip,
    TrialCard: TrialCard, AnswerOption: AnswerOption, FeedbackPanel: FeedbackPanel, Flashcard: Flashcard,
    AlgorithmNode: AlgorithmNode, BranchLabel: BranchLabel, AlgorithmConnector: AlgorithmConnector,
    ProgressBar: ProgressBar, CaseStepper: CaseStepper, StreakPill: StreakPill, XpPill: XpPill, LevelBadge: LevelBadge,
    TabBar: TabBar, SearchField: SearchField, FilterChip: FilterChip, Toggle: Toggle, Select: Select,
    EmptyState: EmptyState, Toast: Toast, Icon: Icon
  };
})();
