import { nextTick, unref } from 'vue';


export default {
  mounted(el, mobile, scrollContainer = window) {
    nextTick(() => {
      const inputs = el.querySelectorAll('input, textarea');
      const isMobile = unref(mobile.value);
      if (!inputs.length || !isMobile) return;


      const onFocus = (input) => {
        const offsetTop = input.getBoundingClientRect().top + scrollContainer.scrollY;
        const scrollTo = offsetTop - 20;

        scrollContainer.scrollTo({
          top: scrollTo,
          behavior: 'smooth',
        });
      };
      inputs.forEach(input => {
        input.addEventListener('focus', () => onFocus(input));
      })

      // Збереження для unmounted
      el.__scrollOnFocusCleanup__ = () => {
        input.removeEventListener('focus', onFocus);
      };
    });
  },

  unmounted(el) {
    if (el.__scrollOnFocusCleanup__) {
      el.__scrollOnFocusCleanup__();
      delete el.__scrollOnFocusCleanup__;
    }
  }
};