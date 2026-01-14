import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'
import ALHelper from '@floriannoever/bc-controladdin-helper';

/**
 * Creates a React root when the specified HTML element is loaded.
 * @param elementId - The ID of the HTML element where the React root will be created.
 */
export async function mountSelf(elementId: string): Promise<HTMLElement> {
  const root = await waitForElementToExistId(elementId, 5000);
  root.setAttribute('svbc-loaded', 'true');

  // Example. Remove for Production
  exampleFunction();

  return root;
}


// Example. Remove for Production
function exampleFunction(): void {
  // Makes the function available to be called in AL
  ALHelper.makeFunctionAccessible(someGlobalFunction);

  // Calls the AL event OnControlReady with the given data
  const datetime = new Date(Date.now());
  ALHelper.invokeEvent('OnControlReady', 'Control Ready Event. Time: ', datetime.toLocaleTimeString());
}

// Example. Remove for Production
function someGlobalFunction(): void {
  window.alert('Hello, from the Control Add-in!');
}

/**
 * Waits for an HTML element with the specified ID to exist in the DOM.
 * @param elementId - The ID of the HTML element to wait for.
 * @returns A promise that resolves with the HTMLElement when it exists.
 */
function waitForElementToExistId(elementId: string, timeoutMs?: number): Promise<HTMLElement> {
  return new Promise((resolve, reject) => {
    const pollInterval = 50;
    let timeoutId: number | undefined;

    function checkElement(): void {
      const element = document.getElementById(elementId);
      if (!element) {
        setTimeout(checkElement, pollInterval);
      } else {
        if (timeoutId) {
          clearTimeout(timeoutId);
        }
        resolve(element);
      }
    }

    if (timeoutMs) {
      timeoutId = setTimeout(() => reject(new Error(`Element with id "${elementId}" did not appear within ${timeoutMs}ms`)), timeoutMs);
    }

    checkElement();
  });
}

const app = (async () => {
  const root = await mountSelf('controlAddIn');

  return mount(App, {
    target: root,
  });
})();

// const app = mount(App, {
//   target: document.getElementById('app')!,
// })

export default app
