(() => {
  'use strict';

  // A small arithmetic parser: user input is never executed as JavaScript.
  function calculate(source) {
    if (typeof source !== 'string' || !source.trim()) throw new Error('Enter a calculation first.');
    if (source.length > 120) throw new Error('Keep the calculation under 120 characters.');
    const text = source.replace(/[×÷−]/g, c => ({'×': '*', '÷': '/', '−': '-'}[c]));
    const tokens = [];
    for (let i = 0; i < text.length;) {
      if (/\s/.test(text[i])) { i++; continue; }
      const number = text.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
      if (number) { tokens.push(Number(number[0])); i += number[0].length; continue; }
      if ('+-*/()%'.includes(text[i])) { tokens.push(text[i++]); continue; }
      throw new Error('Use numbers, +, −, ×, ÷, %, and brackets.');
    }
    let pos = 0;
    function value() {
      if (tokens[pos] === '+') { pos++; return value(); }
      if (tokens[pos] === '-') { pos++; return -value(); }
      let number;
      if (tokens[pos] === '(') {
        pos++;
        number = expression();
        if (tokens[pos++] !== ')') throw new Error('Check the opening and closing brackets.');
      } else {
        number = tokens[pos++];
        if (typeof number !== 'number') throw new Error('Finish the calculation and check the brackets.');
      }
      if (tokens[pos] === '%') { pos++; number /= 100; }
      return number;
    }
    function term() {
      let result = value();
      while (tokens[pos] === '*' || tokens[pos] === '/') {
        const op = tokens[pos++], next = value();
        if (op === '/' && next === 0) throw new Error('You cannot divide by zero.');
        result = op === '*' ? result * next : result / next;
      }
      return result;
    }
    function expression() {
      let result = term();
      while (tokens[pos] === '+' || tokens[pos] === '-') {
        const op = tokens[pos++], next = term();
        result = op === '+' ? result + next : result - next;
      }
      return result;
    }
    const result = expression();
    if (pos !== tokens.length) throw new Error('Check the numbers, operators, and brackets.');
    if (!Number.isFinite(result) || Math.abs(result) > 1e12) throw new Error('That result is too large. Try a smaller calculation.');
    return Object.is(result, -0) ? 0 : result;
  }

  function format(result) {
    return result.toLocaleString('en-US', {useGrouping: false, maximumSignificantDigits: 12});
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {calculate, format};
    return;
  }

  const panel = document.getElementById('calculator-panel');
  const input = document.getElementById('calc-expression');
  const output = document.getElementById('calc-result');
  const error = document.getElementById('calc-error');
  const use = document.getElementById('calc-use');
  let result = null, questionKey = null, onUse = null;

  function changed() {
    result = null;
    output.textContent = '0';
    error.textContent = '';
    use.disabled = true;
  }

  function solve() {
    try {
      result = calculate(input.value);
      output.textContent = format(result);
      error.textContent = '';
      use.disabled = !onUse || Math.abs(result) > 99999;
      if (onUse && use.disabled) error.textContent = 'Answers must be between −99,999 and 99,999.';
    } catch (err) {
      result = null;
      output.textContent = 'Check your calculation';
      error.textContent = err.message;
      use.disabled = true;
    }
  }

  function insert(text) {
    if (result !== null) input.value = /^[+\-*/×÷−%]$/.test(text) ? format(result) : '';
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    if (input.value.length - (end - start) + text.length > 120) return;
    input.value = input.value.slice(0, start) + text + input.value.slice(end);
    input.setSelectionRange(start + text.length, start + text.length);
    changed();
  }

  function backspace() {
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    const from = start === end ? Math.max(0, start - 1) : start;
    input.value = input.value.slice(0, from) + input.value.slice(end);
    input.setSelectionRange(from, from);
    changed();
  }

  input.addEventListener('input', changed);
  panel.addEventListener('click', event => {
    const button = event.target.closest('[data-calc]');
    if (!button || button.disabled) return;
    switch (button.dataset.calc) {
      case 'close': close(true); break;
      case 'clear': input.value = ''; changed(); break;
      case 'back': backspace(); break;
      case 'equals': solve(); break;
      case 'use':
        if (result !== null && onUse && Math.abs(result) <= 99999) {
          const value = result;
          close();
          onUse(value);
        }
        break;
      default: insert(button.dataset.calc);
    }
  });
  panel.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === '=' || (event.key === 'Enter' && event.target === input)) {
      event.preventDefault(); solve();
    } else if (event.target !== input && /^[\d.+\-*/()%]$/.test(event.key)) {
      event.preventDefault(); insert(event.key);
    } else if (event.target !== input && event.key === 'Backspace') {
      event.preventDefault(); backspace();
    }
  });

  function close(restoreFocus = false) {
    panel.hidden = true;
    document.body.classList.remove('calculator-open');
    const launcher = document.querySelector('[data-action="calculator"]');
    launcher?.setAttribute('aria-expanded', 'false');
    if (restoreFocus) launcher?.focus();
  }
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) { event.preventDefault(); close(true); }
  });

  window.PriceDropCalculator = {
    sync(key) {
      if (key !== questionKey) close();
      else if (!panel.hidden) document.querySelector('[data-action="calculator"]')?.setAttribute('aria-expanded', 'true');
    },
    open(options) {
      if (options.key !== questionKey) {
        questionKey = options.key;
        input.value = '';
        changed();
      }
      onUse = options.onUse;
      use.hidden = !onUse;
      use.disabled = result === null || Math.abs(result) > 99999;
      panel.hidden = false;
      document.body.classList.add('calculator-open');
      document.querySelector('[data-action="calculator"]')?.setAttribute('aria-expanded', 'true');
      document.querySelector('.speech')?.scrollIntoView({block: 'start', behavior: 'smooth'});
    }
  };
})();
