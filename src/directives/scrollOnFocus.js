import { nextTick, unref } from 'vue';

function getOffsetTopRelativeToContainer(el, container) {
  let offsetTop = 0;
  let node = el;

  while (node && node !== container && node.offsetParent) {
    offsetTop += node.offsetTop;
    node = node.offsetParent;
  }

  return offsetTop;
}

export default {
  mounted(el, binding) {
    const { scrollContainerSelector, mobile } = binding.value;
    const scrollContainer = scrollContainerSelector
      ? document.querySelector(scrollContainerSelector)
      : window;

    const isMobile = unref(mobile);
    if (!isMobile) return;

    nextTick(() => {
      const inputs = el.querySelectorAll('input, textarea');
      if (!inputs.length) return;

      const listeners = [];

      inputs.forEach(input => {
        const onFocus = () => {
          setTimeout(() => {
            const offsetTop =
              scrollContainer === window
                ? input.getBoundingClientRect().top + window.scrollY
                : getOffsetTopRelativeToContainer(input, scrollContainer);
          
            scrollContainer.scrollTo({
              top: offsetTop - 40,
              behavior: 'smooth',
            });
          }, 300)
        };
          input.addEventListener('focus', onFocus);
          listeners.push(() => input.removeEventListener('focus', onFocus));
      });

      el.__scrollOnFocusCleanup__ = () => {
        listeners.forEach(fn => fn());
      };
    });
  },

  unmounted(el) {
    el.__scrollOnFocusCleanup__?.();
    delete el.__scrollOnFocusCleanup__;
  }
};
