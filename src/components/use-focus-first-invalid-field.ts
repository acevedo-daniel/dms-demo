"use client";

import * as React from "react";

const invalidFieldSelector = '[aria-invalid="true"]:not([aria-hidden="true"])';

/**
 * Returns a function that, after the next render, moves focus to the first
 * field of the given form marked `aria-invalid="true"`. Call it from a submit
 * handler that has just stored validation errors.
 */
export function useFocusFirstInvalidField() {
  const [request, setRequest] = React.useState<{
    form: HTMLFormElement;
  } | null>(null);

  React.useEffect(() => {
    request?.form.querySelector<HTMLElement>(invalidFieldSelector)?.focus();
  }, [request]);

  return React.useCallback((form: HTMLFormElement) => {
    setRequest({ form });
  }, []);
}
