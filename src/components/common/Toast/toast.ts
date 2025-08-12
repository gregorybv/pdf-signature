import { createVNode, render, shallowReactive, type ComponentInternalInstance } from 'vue';
import Toast from './index.vue';
import type { ToastContext, ToastParams } from './types';

const toasts = shallowReactive<ToastContext[]>([]);
let toastKey = 0;

function createToast(params: ToastParams) {
  const id = `toast-${++toastKey}`;
  const options = typeof params === 'string' ? { message: params } : params;
  const container: HTMLElement | null = document.createElement('div');
  const props = {
    ...options,
    id,
  };
  const toast = createVNode(Toast, props);

  render(toast, container);

  if (container.firstElementChild) {
    const appendContainer = document.body;

    appendContainer.append(container.firstElementChild);
  }
  const component = toast.component as ComponentInternalInstance;
  const handleClose: ToastContext['close'] = component.exposed?.close ?? (() => {});

  return { id, component, close: handleClose };
}

export function showToast(params: ToastParams) {
  const toastContext = createToast(params);

  toasts.push(toastContext);

  return {
    close: toastContext.close,
  };
}

export function closeAllToast() {
  for (const item of toasts) {
    item.close();
  }
}

export function getPreviousToast(id: string) {
  const index = toasts.findIndex(item => item.id === id);

  if (index <= 0) return null;

  return toasts[index - 1];
}
