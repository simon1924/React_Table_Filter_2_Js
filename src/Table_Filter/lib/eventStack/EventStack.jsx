import EventTarget from './eventTarget';
import normalizeTarget from './normalizeTarget';

class EventStack {
  #targets = new Map(); // private field

  #find(target, autoCreate = true) {
    const normalized = normalizeTarget(target);

    if (this.#targets.has(normalized)) {
      return this.#targets.get(normalized);
    }

    if (!autoCreate) return null;

    const eventTarget = new EventTarget(normalized);
    this.#targets.set(normalized, eventTarget);
    return eventTarget;
  }

  #remove(target) {
    const normalized = normalizeTarget(target);
    this.#targets.delete(normalized);
  }

  subscribe(name, handlers, options = {}) {
    const { target = document, pool = 'default' } = options;
    const eventTarget = this.#find(target);
    eventTarget.sub(name, handlers, pool);
  }

  unsubscribe(name, handlers, options = {}) {
    const { target = document, pool = 'default' } = options;
    const eventTarget = this.#find(target, false);

    if (eventTarget) {
      eventTarget.unsub(name, handlers, pool);
      if (eventTarget.empty()) {
        this.#remove(target);
      }
    }
  }
}

export default new EventStack();
