import { useEffect, useMemo, useState } from 'react';
import { Check, Clock, Plus, RotateCcw, ShoppingBasket, Shuffle, X } from 'lucide-react';
import { WORKBENCH_DISHES } from '../data/appData';

const CATEGORIES = ['All', 'Ulam', 'Sabaw', 'Merienda'];

function buildInitialCheckedIngredients() {
  const map = {};
  for (const dish of WORKBENCH_DISHES) {
    map[dish.id] = dish.ingredients.filter((item) => item.defaultChecked).map((item) => item.id);
  }
  return map;
}

function buildInitialCompletedSteps() {
  const map = {};
  for (const dish of WORKBENCH_DISHES) {
    map[dish.id] = dish.steps.filter((step) => step.defaultDone).map((step) => step.id);
  }
  return map;
}

function buildInitialPalengkeItems() {
  const lumpiang = WORKBENCH_DISHES[0];
  const initialMissing = lumpiang.ingredients.filter((item) => !item.defaultChecked).slice(0, 4);
  return [
    ...initialMissing.map((item, idx) => ({
      id: `sync-${lumpiang.id}-${item.id}`,
      group: `For ${lumpiang.name}`,
      label: item.label,
      bought: idx === 0,
    })),
    {
      id: 'manual-calamansi',
      group: 'Quick staples',
      label: 'Calamansi (1/4 kg)',
      bought: false,
    },
  ];
}

function formatTimer(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function KusinaWorkbench() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeDishId, setActiveDishId] = useState(WORKBENCH_DISHES[0].id);
  const [checkedByDish, setCheckedByDish] = useState(buildInitialCheckedIngredients);
  const [stepsByDish, setStepsByDish] = useState(buildInitialCompletedSteps);
  const [palengkeItems, setPalengkeItems] = useState(buildInitialPalengkeItems);
  const [manualInput, setManualInput] = useState('');
  const [syncNotice, setSyncNotice] = useState('');
  const [palengkeNotice, setPalengkeNotice] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Showing Lumpiang Shanghai from the starter vault. Filter, roll, check steps, or sync missing items.'
  );

  const activeDish = useMemo(
    () => WORKBENCH_DISHES.find((d) => d.id === activeDishId) || WORKBENCH_DISHES[0],
    [activeDishId]
  );

  const [timerSeconds, setTimerSeconds] = useState(activeDish.timerSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setTimerRunning(false);
    setTimerSeconds(activeDish.timerSeconds);
  }, [activeDish.id, activeDish.timerSeconds]);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setStatusMessage(`Cooking timer finished for ${activeDish.name}.`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, activeDish.name]);

  const filteredDishes = useMemo(
    () =>
      selectedCategory === 'All'
        ? WORKBENCH_DISHES
        : WORKBENCH_DISHES.filter((dish) => dish.category === selectedCategory),
    [selectedCategory]
  );

  const checkedIds = checkedByDish[activeDish.id] || [];
  const completedStepIds = stepsByDish[activeDish.id] || [];
  const uncheckedIngredients = activeDish.ingredients.filter(
    (item) => !checkedIds.includes(item.id)
  );
  const stepProgressPct = Math.round(
    (completedStepIds.length / activeDish.steps.length) * 100
  );

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const matching =
      category === 'All'
        ? WORKBENCH_DISHES
        : WORKBENCH_DISHES.filter((dish) => dish.category === category);
    if (matching.length > 0 && !matching.some((d) => d.id === activeDishId)) {
      setActiveDishId(matching[0].id);
      setStatusMessage(`Filtered to ${category}. Loaded ${matching[0].name}.`);
    } else {
      setStatusMessage(`Filtered Anong Ulam to ${category}.`);
    }
  };

  const handlePickForMe = () => {
    if (filteredDishes.length === 0) return;
    const others = filteredDishes.filter((dish) => dish.id !== activeDishId);
    const pool = others.length > 0 ? others : filteredDishes;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setActiveDishId(picked.id);
    if (filteredDishes.length === 1) {
      setStatusMessage(
        `${picked.name} is the starter ${selectedCategory} dish in this preview.`
      );
    } else {
      setStatusMessage(`Anong Ulam picked ${picked.name} (${picked.total}, ${picked.servings}).`);
    }
  };

  const toggleIngredient = (ingredientId) => {
    setCheckedByDish((prev) => {
      const current = prev[activeDish.id] || [];
      const next = current.includes(ingredientId)
        ? current.filter((id) => id !== ingredientId)
        : [...current, ingredientId];
      return { ...prev, [activeDish.id]: next };
    });
  };

  const toggleStep = (stepId) => {
    setStepsByDish((prev) => {
      const current = prev[activeDish.id] || [];
      const next = current.includes(stepId)
        ? current.filter((id) => id !== stepId)
        : [...current, stepId];
      return { ...prev, [activeDish.id]: next };
    });
  };

  const handleSyncToPalengke = () => {
    if (uncheckedIngredients.length === 0) return;
    const groupName = `For ${activeDish.name}`;
    const existingIds = new Set(palengkeItems.map((item) => item.id));
    const additions = [];

    for (const ing of uncheckedIngredients) {
      const syncId = `sync-${activeDish.id}-${ing.id}`;
      if (!existingIds.has(syncId)) {
        additions.push({
          id: syncId,
          group: groupName,
          label: ing.label,
          bought: false,
        });
      }
    }

    if (additions.length > 0) {
      setPalengkeItems((prev) => [...additions, ...prev]);
      const msg = `Added ${additions.length} missing ${additions.length === 1 ? 'ingredient' : 'ingredients'} to Palengke List under "${groupName}".`;
      setStatusMessage(msg);
      setSyncNotice(msg);
    } else {
      const msg = `All unchecked ${activeDish.name} ingredients are already in your Palengke List.`;
      setStatusMessage(msg);
      setSyncNotice(msg);
    }
  };

  const handleManualAdd = (event) => {
    event?.preventDefault?.();
    const cleaned = manualInput.trim();
    if (!cleaned) return;
    const newItem = {
      id: `manual-${Date.now()}`,
      group: 'Quick staples',
      label: cleaned,
      bought: false,
    };
    setPalengkeItems((prev) => [newItem, ...prev]);
    setManualInput('');
    const msg = `Added "${cleaned}" to Palengke List.`;
    setStatusMessage(msg);
    setPalengkeNotice(msg);
  };

  const toggleBought = (itemId) => {
    setPalengkeItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, bought: !item.bought } : item))
    );
  };

  const removePalengkeItem = (itemId) => {
    setPalengkeItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleResetDemo = () => {
    setSelectedCategory('All');
    setActiveDishId(WORKBENCH_DISHES[0].id);
    setCheckedByDish(buildInitialCheckedIngredients());
    setStepsByDish(buildInitialCompletedSteps());
    setPalengkeItems(buildInitialPalengkeItems());
    setManualInput('');
    setSyncNotice('');
    setPalengkeNotice('');
    setTimerRunning(false);
    setTimerSeconds(WORKBENCH_DISHES[0].timerSeconds);
    setStatusMessage('Reset preview to the default Lumpiang Shanghai example.');
  };

  const groupedPalengke = useMemo(() => {
    const groups = new Map();
    for (const item of palengkeItems) {
      if (!groups.has(item.group)) groups.set(item.group, []);
      groups.get(item.group).push(item);
    }
    return Array.from(groups.entries());
  }, [palengkeItems]);

  const boughtCount = palengkeItems.filter((item) => item.bought).length;

  return (
    <div className="workbench" id="kitchen-workbench">
      {/* Top Anong Ulam? Control Bar */}
      <div className="workbench-bar">
        <div className="workbench-bar-left">
          <h3 className="workbench-title">Anong Ulam?</h3>
          <div className="chip-row" role="group" aria-label="Filter starter dishes by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className="choice-btn"
                aria-pressed={selectedCategory === category}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="chip-row">
          <button
            type="button"
            id="wb-pick-btn"
            className="pick-btn"
            onClick={handlePickForMe}
          >
            <Shuffle size={16} aria-hidden="true" />
            <span>Pick for Me</span>
          </button>
          <button
            type="button"
            id="wb-reset-btn"
            className="wb-small-btn"
            onClick={handleResetDemo}
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span style={{ marginLeft: '6px' }}>Reset</span>
          </button>
        </div>
      </div>

      {/* Live status + direct dish switcher */}
      <div className="workbench-bar" style={{ paddingBottom: '0.85rem' }}>
        <div className="chip-row" role="group" aria-label="Choose a starter recipe">
          {filteredDishes.map((dish) => (
            <button
              key={dish.id}
              type="button"
              className="choice-btn"
              aria-pressed={activeDish.id === dish.id}
              onClick={() => {
                setActiveDishId(dish.id);
                setStatusMessage(`Opened ${dish.name} (${dish.total}, ${dish.servings}).`);
              }}
            >
              {dish.name}
            </button>
          ))}
        </div>
        <p className="workbench-status" role="status" aria-live="polite" id="wb-status">
          {statusMessage}
        </p>
      </div>

      {/* Synchronized Two-Column Kitchen + Palengke Workspace */}
      <div className="workbench-columns">
        {/* Left: Recipe Ingredients, Timer & Step Progress */}
        <div className="wb-panel" aria-label="Active recipe progress">
          <div className="wb-dish-head">
            <div>
              <h3 className="wb-dish-name" id="wb-dish-name">
                {activeDish.name}
              </h3>
              <span className="wb-dish-region">
                {activeDish.region} · {activeDish.screenshotNote}
              </span>
            </div>
            <span className={`dish-tag ${activeDish.category.toLowerCase()}`}>
              {activeDish.category}
            </span>
          </div>

          <div className="wb-timing-strip" aria-label="Recipe timing summary">
            <div className="wb-timing-cell">
              <span className="wb-timing-label">Prep</span>
              <span className="wb-timing-val">{activeDish.prep}</span>
            </div>
            <div className="wb-timing-cell">
              <span className="wb-timing-label">Cook</span>
              <span className="wb-timing-val">{activeDish.cook}</span>
            </div>
            <div className="wb-timing-cell">
              <span className="wb-timing-label">Total</span>
              <span className="wb-timing-val">{activeDish.total}</span>
            </div>
            <div className="wb-timing-cell">
              <span className="wb-timing-label">Yield</span>
              <span className="wb-timing-val">{activeDish.servings}</span>
            </div>
          </div>

          {/* Ingredients checklist */}
          <div className="wb-subhead">
            <h4>Ingredients on hand</h4>
            <span className="wb-count">
              {checkedIds.length} of {activeDish.ingredients.length} checked
            </span>
          </div>

          <ul className="wb-checklist">
            {activeDish.ingredients.slice(0, 6).map((item) => {
              const isChecked = checkedIds.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    role="checkbox"
                    className="wb-check-row"
                    aria-checked={isChecked}
                    onClick={() => toggleIngredient(item.id)}
                  >
                    <span className="wb-check-box" aria-hidden="true">
                      {isChecked ? <Check size={13} strokeWidth={3} /> : null}
                    </span>
                    <span className="wb-check-text">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="wb-sync-row">
            <button
              type="button"
              id="wb-sync-palengke"
              className="wb-sync-btn"
              onClick={handleSyncToPalengke}
              disabled={uncheckedIngredients.length === 0}
            >
              <ShoppingBasket size={16} aria-hidden="true" />
              <span>
                {uncheckedIngredients.length > 0
                  ? `Add ${uncheckedIngredients.length} Unchecked to Palengke List`
                  : 'All Ingredients Checked'}
              </span>
            </button>
            {activeDish.ingredients.length > 6 ? (
              <span className="wb-count">
                Showing 6 of {activeDish.ingredients.length}; sync sends all unchecked items.
              </span>
            ) : null}
          </div>

          {syncNotice ? (
            <p className="wb-inline-feedback" id="wb-sync-feedback" role="status" aria-live="polite">
              {syncNotice}
            </p>
          ) : null}

          {/* Built-in Cooking Timer */}
          <div className="wb-timer-bar" aria-label="Cooking timer">
            <div className="wb-timer-readout">
              <Clock size={18} aria-hidden="true" />
              <span>Cooking Timer</span>
              <span className="wb-timer-digits" id="wb-timer-readout">
                {formatTimer(timerSeconds)}
              </span>
            </div>
            <div className="wb-timer-controls">
              <button
                type="button"
                className="wb-small-btn"
                onClick={() => setTimerRunning((prev) => !prev)}
              >
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button
                type="button"
                className="wb-small-btn"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSeconds(activeDish.timerSeconds);
                }}
              >
                Reset
              </button>
            </div>
          </div>

          {/* Step-by-Step Progress */}
          <div className="wb-subhead">
            <h4>Cooking instructions</h4>
            <span className="wb-count" id="wb-step-count">
              {completedStepIds.length} of {activeDish.steps.length} steps completed (
              {stepProgressPct}%)
            </span>
          </div>
          <div
            className="wb-progress-track"
            role="progressbar"
            aria-valuenow={stepProgressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Cooking step completion"
          >
            <div className="wb-progress-fill" style={{ width: `${stepProgressPct}%` }} />
          </div>

          <ol className="wb-step-list">
            {activeDish.steps.map((step, index) => {
              const isDone = completedStepIds.includes(step.id);
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    role="checkbox"
                    className="wb-step-btn"
                    aria-checked={isDone}
                    onClick={() => toggleStep(step.id)}
                  >
                    <span className="wb-step-num">Step {index + 1}</span>
                    <span className="wb-step-body">{step.text}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Right: Live Palengke List */}
        <div className="wb-panel" aria-label="Palengke ingredient list">
          <div className="wb-subhead" style={{ marginBottom: '0.85rem' }}>
            <h3 className="wb-dish-name" style={{ fontSize: '1.25rem' }}>
              Palengke List
            </h3>
            <span className="wb-count" id="wb-palengke-count">
              {boughtCount} of {palengkeItems.length} items bought
            </span>
          </div>

          <form className="palengke-form" onSubmit={handleManualAdd}>
            <label htmlFor="palengke-quick-add" className="sr-only">
              Add staple to Palengke List
            </label>
            <input
              id="palengke-quick-add"
              type="text"
              className="palengke-input"
              placeholder="Add item (e.g., Mantika, Patis)"
              value={manualInput}
              onChange={(event) => setManualInput(event.target.value)}
            />
            <button type="submit" className="pick-btn" id="wb-palengke-add">
              <Plus size={16} aria-hidden="true" />
              <span>Add</span>
            </button>
          </form>

          {palengkeNotice ? (
            <p
              className="wb-inline-feedback"
              id="wb-palengke-feedback"
              role="status"
              aria-live="polite"
            >
              {palengkeNotice}
            </p>
          ) : null}

          {groupedPalengke.length === 0 ? (
            <p className="workbench-status">
              Your Palengke List is empty. Export unchecked ingredients from a recipe or add a
              staple above.
            </p>
          ) : (
            groupedPalengke.map(([groupName, items]) => {
              const groupBought = items.filter((i) => i.bought).length;
              return (
                <div key={groupName} className="palengke-group">
                  <div className="palengke-group-head">
                    <span>{groupName}</span>
                    <span className="wb-count">
                      {groupBought}/{items.length}
                    </span>
                  </div>
                  <ul className="palengke-list">
                    {items.map((item) => (
                      <li key={item.id} className="palengke-item">
                        <button
                          type="button"
                          role="checkbox"
                          className="wb-check-row"
                          aria-checked={item.bought}
                          onClick={() => toggleBought(item.id)}
                        >
                          <span className="wb-check-box" aria-hidden="true">
                            {item.bought ? <Check size={13} strokeWidth={3} /> : null}
                          </span>
                          <span className="wb-check-text">{item.label}</span>
                        </button>
                        <button
                          type="button"
                          className="palengke-remove"
                          onClick={() => removePalengkeItem(item.id)}
                          aria-label={`Remove ${item.label} from Palengke List`}
                        >
                          <X size={16} aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
