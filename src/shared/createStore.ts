import { act, useSyncExternalStore } from "react";

type SetStateAction<Value> =
  | ((prevState: Value) => Partial<Value>)
  | Partial<Value>;

type Listener<Value> = (state: Value, prevState: Value) => void;

type StoreApi<Value> = {
  getState: () => Value;
  getInitialState: () => Value;
  setState: (action: SetStateAction<Value>) => void;
  subscribe: (listener: Listener<Value>) => () => void;

  use(): Value;
  use<Selected>(selector: (state: Value) => Selected): Selected;
  use<Selected>(selector?: (state: Value) => Selected): Value | Selected;
};

type StoreCreator<Value> = (
  set: (action: SetStateAction<Value>) => void,
  get: () => Value,
) => Value;

export const createStoreDIY = <Value>(
  storeCreator: StoreCreator<Value>,
): StoreApi<Value> => {
  type Api = StoreApi<Value>;

  let state: Value;
  const listeners = new Set<Listener<Value>>();

  const getState: Api["getState"] = () => state;

  const getInitialState: Api["getInitialState"] = () => initalState;

  const setState: Api["setState"] = (action) => {
    const nextState = typeof action === "function" ? action(state) : action;

    if (!Object.is(state, nextState)) {
      const prevState = state;

      state =
        typeof nextState !== "object" || nextState === null
          ? nextState
          : Object.assign({}, state, nextState);

      listeners.forEach((listener) => listener(state, prevState));
    }
  };

  const subscribe = (listener: Listener<Value>) => {
    listeners.add(listener);

    return () => listeners.delete(listener);
  };

  function use(): Value;
  function use<Selected>(selector: (state: Value) => Selected): Selected;
  function use<Selected>(
    selector?: (state: Value) => Selected,
  ): Value | Selected {
    return useSyncExternalStore(subscribe, () =>
      selector ? selector(getState()) : getState(),
    );
  }

  const initalState = (state = storeCreator(setState, getState));

  return {
    getState,
    setState,
    getInitialState,
    subscribe,
    use,
  };
};
