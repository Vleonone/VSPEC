/**
 * 平滑滚动到指定位置
 */
export function smoothScrollTo(
  targetY: number,
  duration: number = 800,
  easing: (t: number) => number = easeInOutCubic
) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();

  function scroll() {
    const currentTime = performance.now();
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easing(progress);

    window.scrollTo(0, startY + distance * easedProgress);

    if (progress < 1) {
      requestAnimationFrame(scroll);
    }
  }

  requestAnimationFrame(scroll);
}

/**
 * 平滑滚动到元素
 */
export function smoothScrollToElement(
  element: HTMLElement | null,
  offset: number = 0,
  duration: number = 800
) {
  if (!element) return;

  const targetY = element.getBoundingClientRect().top + window.scrollY + offset;
  smoothScrollTo(targetY, duration);
}

/**
 * 平滑滚动到锚点
 */
export function smoothScrollToAnchor(
  anchorId: string,
  offset: number = -80, // 默认考虑固定导航栏高度
  duration: number = 800
) {
  const element = document.getElementById(anchorId.replace('#', ''));
  smoothScrollToElement(element, offset, duration);
}

/**
 * Easing 函数
 */
export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

export function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

/**
 * 防抖函数
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * 节流函数
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;

  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * 检测元素是否在视口中
 */
export function isElementInViewport(
  element: HTMLElement,
  offset: number = 0
): boolean {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= -offset &&
    rect.left >= -offset &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth) + offset
  );
}

/**
 * 获取元素相对于视口的可见百分比
 */
export function getElementVisibilityRatio(element: HTMLElement): number {
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  
  // 完全在视口上方或下方
  if (rect.bottom < 0 || rect.top > windowHeight) return 0;
  
  // 计算可见部分
  const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
  const totalHeight = rect.height;
  
  return totalHeight > 0 ? visibleHeight / totalHeight : 0;
}

/**
 * 锁定/解锁页面滚动 (用于模态框等)
 */
let scrollPosition = 0;

export function lockScroll() {
  scrollPosition = window.scrollY;
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollPosition}px`;
  document.body.style.width = '100%';
}

export function unlockScroll() {
  document.body.style.removeProperty('overflow');
  document.body.style.removeProperty('position');
  document.body.style.removeProperty('top');
  document.body.style.removeProperty('width');
  window.scrollTo(0, scrollPosition);
}

/**
 * 触觉反馈 (移动端振动)
 */
export function hapticFeedback(pattern: number | number[] = 10) {
  if ('vibrate' in navigator) {
    navigator.vibrate(pattern);
  }
}
