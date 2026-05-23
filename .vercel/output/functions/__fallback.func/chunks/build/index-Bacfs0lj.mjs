import { P as reactExports, H as jsxRuntimeExports } from "./server-D-OX5ikh.mjs";
import { L as Link } from "./router-BLJVov7P.mjs";
import { q as usePresence, u as useConstant, o as useIsomorphicLayoutEffect, L as LayoutGroupContext, j as motion, P as PresenceContext, p as prefersReducedMotion, M as MotionConfigContext, m as microtask, a as cancelMicrotask, h as isHTMLElement, k as motionValue, n as noop, i as interpolate, c as cancelFrame, d as collectMotionValues, r as resize, f as frame, g as frameData, e as defaultOffset$1, b as clamp, l as progress, v as velocityPerSecond } from "./proxy-BeK2-DkV.mjs";
import "node:async_hooks";
import "node:stream";
import "node:stream/web";
import "util";
import "crypto";
import "async_hooks";
import "stream";
function observeTimeline(update, timeline) {
  let prevProgress;
  const onFrame = () => {
    const { currentTime } = timeline;
    const percentage = currentTime === null ? 0 : currentTime.value;
    const progress2 = percentage / 100;
    if (prevProgress !== progress2) {
      update(progress2);
    }
    prevProgress = progress2;
  };
  frame.preUpdate(onFrame, true);
  return () => cancelFrame(onFrame);
}
function transform(...args) {
  const useImmediate = !Array.isArray(args[0]);
  const argOffset = useImmediate ? 0 : -1;
  const inputValue = args[0 + argOffset];
  const inputRange = args[1 + argOffset];
  const outputRange = args[2 + argOffset];
  const options = args[3 + argOffset];
  const interpolator = interpolate(inputRange, outputRange, options);
  return useImmediate ? interpolator(inputValue) : interpolator;
}
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
      size.direction = computedStyle.direction;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = children.props?.ref ?? children?.ref;
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom, direction } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const isRTL = direction === "rtl";
    const x = anchorX === "left" ? isRTL ? `right: ${right}` : `left: ${left}` : isRTL ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      ref.current?.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender?.();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && safeToRemove?.();
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
function canUseNativeTimeline(target) {
  return false;
}
const maxElapsed = 50;
const createAxisInfo = () => ({
  current: 0,
  offset: [],
  progress: 0,
  scrollLength: 0,
  targetOffset: 0,
  targetLength: 0,
  containerLength: 0,
  velocity: 0
});
const createScrollInfo = () => ({
  time: 0,
  x: createAxisInfo(),
  y: createAxisInfo()
});
const keys = {
  x: {
    length: "Width",
    position: "Left"
  },
  y: {
    length: "Height",
    position: "Top"
  }
};
function updateAxisInfo(element, axisName, info, time) {
  const axis = info[axisName];
  const { length, position } = keys[axisName];
  const prev = axis.current;
  const prevTime = info.time;
  axis.current = Math.abs(element[`scroll${position}`]);
  axis.scrollLength = element[`scroll${length}`] - element[`client${length}`];
  axis.offset.length = 0;
  axis.offset[0] = 0;
  axis.offset[1] = axis.scrollLength;
  axis.progress = progress(0, axis.scrollLength, axis.current);
  const elapsed = time - prevTime;
  axis.velocity = elapsed > maxElapsed ? 0 : velocityPerSecond(axis.current - prev, elapsed);
}
function updateScrollInfo(element, info, time) {
  updateAxisInfo(element, "x", info, time);
  updateAxisInfo(element, "y", info, time);
  info.time = time;
}
function calcInset(element, container) {
  const inset = { x: 0, y: 0 };
  let current = element;
  while (current && current !== container) {
    if (isHTMLElement(current)) {
      inset.x += current.offsetLeft;
      inset.y += current.offsetTop;
      current = current.offsetParent;
    } else if (current.tagName === "svg") {
      const svgBoundingBox = current.getBoundingClientRect();
      current = current.parentElement;
      const parentBoundingBox = current.getBoundingClientRect();
      inset.x += svgBoundingBox.left - parentBoundingBox.left;
      inset.y += svgBoundingBox.top - parentBoundingBox.top;
    } else if (current instanceof SVGGraphicsElement) {
      const { x, y } = current.getBBox();
      inset.x += x;
      inset.y += y;
      let svg = null;
      let parent = current.parentNode;
      while (!svg) {
        if (parent.tagName === "svg") {
          svg = parent;
        }
        parent = current.parentNode;
      }
      current = svg;
    } else {
      break;
    }
  }
  return inset;
}
const namedEdges = {
  start: 0,
  center: 0.5,
  end: 1
};
function resolveEdge(edge, length, inset = 0) {
  let delta = 0;
  if (edge in namedEdges) {
    edge = namedEdges[edge];
  }
  if (typeof edge === "string") {
    const asNumber = parseFloat(edge);
    if (edge.endsWith("px")) {
      delta = asNumber;
    } else if (edge.endsWith("%")) {
      edge = asNumber / 100;
    } else if (edge.endsWith("vw")) {
      delta = asNumber / 100 * document.documentElement.clientWidth;
    } else if (edge.endsWith("vh")) {
      delta = asNumber / 100 * document.documentElement.clientHeight;
    } else {
      edge = asNumber;
    }
  }
  if (typeof edge === "number") {
    delta = length * edge;
  }
  return inset + delta;
}
const defaultOffset = [0, 0];
function resolveOffset(offset, containerLength, targetLength, targetInset) {
  let offsetDefinition = Array.isArray(offset) ? offset : defaultOffset;
  let targetPoint = 0;
  let containerPoint = 0;
  if (typeof offset === "number") {
    offsetDefinition = [offset, offset];
  } else if (typeof offset === "string") {
    offset = offset.trim();
    if (offset.includes(" ")) {
      offsetDefinition = offset.split(" ");
    } else {
      offsetDefinition = [offset, namedEdges[offset] ? offset : `0`];
    }
  }
  targetPoint = resolveEdge(offsetDefinition[0], targetLength, targetInset);
  containerPoint = resolveEdge(offsetDefinition[1], containerLength);
  return targetPoint - containerPoint;
}
const ScrollOffset = {
  Enter: [
    [0, 1],
    [1, 1]
  ],
  Exit: [
    [0, 0],
    [1, 0]
  ],
  Any: [
    [1, 0],
    [0, 1]
  ],
  All: [
    [0, 0],
    [1, 1]
  ]
};
const point = { x: 0, y: 0 };
function getTargetSize(target) {
  return "getBBox" in target && target.tagName !== "svg" ? target.getBBox() : { width: target.clientWidth, height: target.clientHeight };
}
function resolveOffsets(container, info, options) {
  const { offset: offsetDefinition = ScrollOffset.All } = options;
  const { target = container, axis = "y" } = options;
  const lengthLabel = axis === "y" ? "height" : "width";
  const inset = target !== container ? calcInset(target, container) : point;
  const targetSize = target === container ? { width: container.scrollWidth, height: container.scrollHeight } : getTargetSize(target);
  const containerSize = {
    width: container.clientWidth,
    height: container.clientHeight
  };
  info[axis].offset.length = 0;
  let hasChanged = !info[axis].interpolate;
  const numOffsets = offsetDefinition.length;
  for (let i = 0; i < numOffsets; i++) {
    const offset = resolveOffset(offsetDefinition[i], containerSize[lengthLabel], targetSize[lengthLabel], inset[axis]);
    if (!hasChanged && offset !== info[axis].interpolatorOffsets[i]) {
      hasChanged = true;
    }
    info[axis].offset[i] = offset;
  }
  if (hasChanged) {
    info[axis].interpolate = interpolate(info[axis].offset, defaultOffset$1(offsetDefinition), { clamp: false });
    info[axis].interpolatorOffsets = [...info[axis].offset];
  }
  info[axis].progress = clamp(0, 1, info[axis].interpolate(info[axis].current));
}
function measure(container, target = container, info) {
  info.x.targetOffset = 0;
  info.y.targetOffset = 0;
  if (target !== container) {
    let node = target;
    while (node && node !== container) {
      info.x.targetOffset += node.offsetLeft;
      info.y.targetOffset += node.offsetTop;
      node = node.offsetParent;
    }
  }
  info.x.targetLength = target === container ? target.scrollWidth : target.clientWidth;
  info.y.targetLength = target === container ? target.scrollHeight : target.clientHeight;
  info.x.containerLength = container.clientWidth;
  info.y.containerLength = container.clientHeight;
}
function createOnScrollHandler(element, onScroll, info, options = {}) {
  return {
    measure: (time) => {
      measure(element, options.target, info);
      updateScrollInfo(element, info, time);
      if (options.offset || options.target) {
        resolveOffsets(element, info, options);
      }
    },
    notify: () => onScroll(info)
  };
}
const scrollListeners = /* @__PURE__ */ new WeakMap();
const resizeListeners = /* @__PURE__ */ new WeakMap();
const onScrollHandlers = /* @__PURE__ */ new WeakMap();
const scrollSize = /* @__PURE__ */ new WeakMap();
const dimensionCheckProcesses = /* @__PURE__ */ new WeakMap();
const getEventTarget = (element) => element === document.scrollingElement ? window : element;
function scrollInfo(onScroll, { container = document.scrollingElement, trackContentSize = false, ...options } = {}) {
  if (!container)
    return noop;
  let containerHandlers = onScrollHandlers.get(container);
  if (!containerHandlers) {
    containerHandlers = /* @__PURE__ */ new Set();
    onScrollHandlers.set(container, containerHandlers);
  }
  const info = createScrollInfo();
  const containerHandler = createOnScrollHandler(container, onScroll, info, options);
  containerHandlers.add(containerHandler);
  if (!scrollListeners.has(container)) {
    const measureAll = () => {
      for (const handler of containerHandlers) {
        handler.measure(frameData.timestamp);
      }
      frame.preUpdate(notifyAll);
    };
    const notifyAll = () => {
      for (const handler of containerHandlers) {
        handler.notify();
      }
    };
    const listener2 = () => frame.read(measureAll);
    scrollListeners.set(container, listener2);
    const target = getEventTarget(container);
    window.addEventListener("resize", listener2);
    if (container !== document.documentElement) {
      resizeListeners.set(container, resize(container, listener2));
    }
    target.addEventListener("scroll", listener2);
    listener2();
  }
  if (trackContentSize && !dimensionCheckProcesses.has(container)) {
    const listener2 = scrollListeners.get(container);
    const size = {
      width: container.scrollWidth,
      height: container.scrollHeight
    };
    scrollSize.set(container, size);
    const checkScrollDimensions = () => {
      const newWidth = container.scrollWidth;
      const newHeight = container.scrollHeight;
      if (size.width !== newWidth || size.height !== newHeight) {
        listener2();
        size.width = newWidth;
        size.height = newHeight;
      }
    };
    const dimensionCheckProcess = frame.read(checkScrollDimensions, true);
    dimensionCheckProcesses.set(container, dimensionCheckProcess);
  }
  const listener = scrollListeners.get(container);
  frame.read(listener, false, true);
  return () => {
    cancelFrame(listener);
    const currentHandlers = onScrollHandlers.get(container);
    if (!currentHandlers)
      return;
    currentHandlers.delete(containerHandler);
    if (currentHandlers.size)
      return;
    const scrollListener = scrollListeners.get(container);
    scrollListeners.delete(container);
    if (scrollListener) {
      getEventTarget(container).removeEventListener("scroll", scrollListener);
      resizeListeners.get(container)?.();
      window.removeEventListener("resize", scrollListener);
    }
    const dimensionCheckProcess = dimensionCheckProcesses.get(container);
    if (dimensionCheckProcess) {
      cancelFrame(dimensionCheckProcess);
      dimensionCheckProcesses.delete(container);
    }
    scrollSize.delete(container);
  };
}
const presets = [
  [ScrollOffset.Enter, "entry"],
  [ScrollOffset.Exit, "exit"],
  [ScrollOffset.Any, "cover"],
  [ScrollOffset.All, "contain"]
];
const stringToProgress = {
  start: 0,
  end: 1
};
function parseStringOffset(s) {
  const parts = s.trim().split(/\s+/);
  if (parts.length !== 2)
    return void 0;
  const a = stringToProgress[parts[0]];
  const b = stringToProgress[parts[1]];
  if (a === void 0 || b === void 0)
    return void 0;
  return [a, b];
}
function normaliseOffset(offset) {
  if (offset.length !== 2)
    return void 0;
  const result = [];
  for (const item of offset) {
    if (Array.isArray(item)) {
      result.push(item);
    } else if (typeof item === "string") {
      const parsed = parseStringOffset(item);
      if (!parsed)
        return void 0;
      result.push(parsed);
    } else {
      return void 0;
    }
  }
  return result;
}
function matchesPreset(offset, preset) {
  const normalised = normaliseOffset(offset);
  if (!normalised)
    return false;
  for (let i = 0; i < 2; i++) {
    const o = normalised[i];
    const p = preset[i];
    if (o[0] !== p[0] || o[1] !== p[1])
      return false;
  }
  return true;
}
function offsetToViewTimelineRange(offset) {
  if (!offset) {
    return { rangeStart: "contain 0%", rangeEnd: "contain 100%" };
  }
  for (const [preset, name] of presets) {
    if (matchesPreset(offset, preset)) {
      return { rangeStart: `${name} 0%`, rangeEnd: `${name} 100%` };
    }
  }
  return void 0;
}
const timelineCache = /* @__PURE__ */ new Map();
function scrollTimelineFallback(options) {
  const currentTime = { value: 0 };
  const cancel = scrollInfo((info) => {
    currentTime.value = info[options.axis].progress * 100;
  }, options);
  return { currentTime, cancel };
}
function getTimeline({ source, container, ...options }) {
  const { axis } = options;
  if (source)
    container = source;
  let containerCache = timelineCache.get(container);
  if (!containerCache) {
    containerCache = /* @__PURE__ */ new Map();
    timelineCache.set(container, containerCache);
  }
  const targetKey = options.target ?? "self";
  let targetCache = containerCache.get(targetKey);
  if (!targetCache) {
    targetCache = {};
    containerCache.set(targetKey, targetCache);
  }
  const axisKey = axis + (options.offset ?? []).join(",");
  if (!targetCache[axisKey]) {
    if (options.target && canUseNativeTimeline(options.target)) {
      const range = offsetToViewTimelineRange(options.offset);
      if (range) {
        targetCache[axisKey] = new ViewTimeline({
          subject: options.target,
          axis
        });
      } else {
        targetCache[axisKey] = scrollTimelineFallback({
          container,
          ...options
        });
      }
    } else if (canUseNativeTimeline()) {
      targetCache[axisKey] = new ScrollTimeline({
        source: container,
        axis
      });
    } else {
      targetCache[axisKey] = scrollTimelineFallback({
        container,
        ...options
      });
    }
  }
  return targetCache[axisKey];
}
function attachToAnimation(animation, options) {
  const timeline = getTimeline(options);
  const range = options.target ? offsetToViewTimelineRange(options.offset) : void 0;
  const useNative = options.target ? canUseNativeTimeline(options.target) && !!range : canUseNativeTimeline();
  return animation.attachTimeline({
    timeline: useNative ? timeline : void 0,
    ...range && useNative && {
      rangeStart: range.rangeStart,
      rangeEnd: range.rangeEnd
    },
    observe: (valueAnimation) => {
      valueAnimation.pause();
      return observeTimeline((progress2) => {
        valueAnimation.time = valueAnimation.iterationDuration * progress2;
      }, timeline);
    }
  });
}
function isElementTracking(options) {
  return options && (options.target || options.offset);
}
function isOnScrollWithInfo(onScroll) {
  return onScroll.length === 2;
}
function attachToFunction(onScroll, options) {
  if (isOnScrollWithInfo(onScroll) || isElementTracking(options)) {
    return scrollInfo((info) => {
      onScroll(info[options.axis].progress, info);
    }, options);
  } else {
    return observeTimeline(onScroll, getTimeline(options));
  }
}
function scroll(onScroll, { axis = "y", container = document.scrollingElement, ...options } = {}) {
  if (!container)
    return noop;
  const optionsWithDefaults = { axis, container, ...options };
  return typeof onScroll === "function" ? attachToFunction(onScroll, optionsWithDefaults) : attachToAnimation(onScroll, optionsWithDefaults);
}
const createScrollMotionValues = () => ({
  scrollX: motionValue(0),
  scrollY: motionValue(0),
  scrollXProgress: motionValue(0),
  scrollYProgress: motionValue(0)
});
const isRefPending = (ref) => {
  if (!ref)
    return false;
  return !ref.current;
};
function makeAccelerateConfig(axis, options, container, target) {
  return {
    // Refs attach child-first; defer so target.current is populated
    // before scroll() reads it.
    factory: (animation) => {
      let cleanup;
      const start = () => {
        if (isRefPending(container) || isRefPending(target)) {
          microtask.read(start);
          return;
        }
        cleanup = scroll(animation, {
          ...options,
          axis,
          container: container?.current || void 0,
          target: target?.current || void 0
        });
      };
      microtask.read(start);
      return () => {
        cancelMicrotask(start);
        cleanup?.();
      };
    },
    times: [0, 1],
    keyframes: [0, 1],
    ease: (v) => v,
    duration: 1
  };
}
function canAccelerateScroll(target, offset) {
  return false;
}
function useScroll({ container, target, ...options } = {}) {
  const values = useConstant(createScrollMotionValues);
  if (canAccelerateScroll(target, options.offset)) {
    values.scrollXProgress.accelerate = makeAccelerateConfig("x", options, container, target);
    values.scrollYProgress.accelerate = makeAccelerateConfig("y", options, container, target);
  }
  const scrollAnimation = reactExports.useRef(null);
  const needsStart = reactExports.useRef(false);
  const start = reactExports.useCallback(() => {
    scrollAnimation.current = scroll((_progress, { x, y }) => {
      values.scrollX.set(x.current);
      values.scrollXProgress.set(x.progress);
      values.scrollY.set(y.current);
      values.scrollYProgress.set(y.progress);
    }, {
      ...options,
      container: container?.current || void 0,
      target: target?.current || void 0
    });
    return () => {
      scrollAnimation.current?.();
    };
  }, [container, target, JSON.stringify(options.offset)]);
  useIsomorphicLayoutEffect(() => {
    needsStart.current = false;
    if (isRefPending(container) || isRefPending(target)) {
      needsStart.current = true;
      return;
    } else {
      return start();
    }
  }, [start]);
  reactExports.useEffect(() => {
    if (!needsStart.current)
      return;
    let cleanup;
    const tryStart = () => {
      const containerPending = isRefPending(container);
      const targetPending = isRefPending(target);
      if (!containerPending && !targetPending)
        cleanup = start();
    };
    microtask.read(tryStart);
    return () => {
      cancelMicrotask(tryStart);
      cleanup?.();
    };
  }, [start]);
  return values;
}
function useMotionValue(initial) {
  const value = useConstant(() => motionValue(initial));
  const { isStatic } = reactExports.useContext(MotionConfigContext);
  if (isStatic) {
    const [, setLatest] = reactExports.useState(initial);
    reactExports.useEffect(() => value.on("change", setLatest), []);
  }
  return value;
}
function useCombineMotionValues(values, combineValues) {
  const value = useMotionValue(combineValues());
  const updateValue = () => value.set(combineValues());
  updateValue();
  useIsomorphicLayoutEffect(() => {
    const scheduleUpdate = () => frame.preRender(updateValue, false, true);
    const subscriptions = values.map((v) => v.on("change", scheduleUpdate));
    return () => {
      subscriptions.forEach((unsubscribe) => unsubscribe());
      cancelFrame(updateValue);
    };
  });
  return value;
}
function useComputed(compute) {
  collectMotionValues.current = [];
  compute();
  const value = useCombineMotionValues(collectMotionValues.current, compute);
  collectMotionValues.current = void 0;
  return value;
}
function useTransform(input, inputRangeOrTransformer, outputRangeOrMap, options) {
  if (typeof input === "function") {
    return useComputed(input);
  }
  const isOutputMap = outputRangeOrMap !== void 0 && !Array.isArray(outputRangeOrMap) && typeof inputRangeOrTransformer !== "function";
  if (isOutputMap) {
    return useMapTransform(input, inputRangeOrTransformer, outputRangeOrMap, options);
  }
  const outputRange = outputRangeOrMap;
  const transformer = typeof inputRangeOrTransformer === "function" ? inputRangeOrTransformer : transform(inputRangeOrTransformer, outputRange, options);
  const result = Array.isArray(input) ? useListTransform(input, transformer) : useListTransform([input], ([latest]) => transformer(latest));
  const inputAccelerate = !Array.isArray(input) ? input.accelerate : void 0;
  if (inputAccelerate && !inputAccelerate.isTransformed && typeof inputRangeOrTransformer !== "function" && Array.isArray(outputRangeOrMap) && options?.clamp !== false) {
    result.accelerate = {
      ...inputAccelerate,
      times: inputRangeOrTransformer,
      keyframes: outputRangeOrMap,
      isTransformed: true,
      ...{}
    };
  }
  return result;
}
function useListTransform(values, transformer) {
  const latest = useConstant(() => []);
  return useCombineMotionValues(values, () => {
    latest.length = 0;
    const numValues = values.length;
    for (let i = 0; i < numValues; i++) {
      latest[i] = values[i].get();
    }
    return transformer(latest);
  });
}
function useMapTransform(inputValue, inputRange, outputMap, options) {
  const keys2 = useConstant(() => Object.keys(outputMap));
  const output = useConstant(() => ({}));
  for (const key of keys2) {
    output[key] = useTransform(inputValue, inputRange, outputMap[key], options);
  }
  return output;
}
function useReducedMotion() {
  const [shouldReduceMotion] = reactExports.useState(prefersReducedMotion.current);
  return shouldReduceMotion;
}
const portrait = "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779430843/PFP_2_2-min_so9h9o.webp";
const workKyo = "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429934/Artboard_6_k9vipm.webp";
const workIgnite = "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429901/a228b6211579151.6725b90f2853f_wd8jrf.webp";
const workGreenPulse = "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429910/13745d207895769.66e5506392610_rv8r0v.webp";
const workStreetSpice = "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429928/4d0b91206123275.66c700aee1c6b_afb1dh.webp";
const CLOUDINARY_WIDTHS = [640, 960, 1280, 1600];
function cloudinaryImage(src, width) {
  return src.includes("/upload/") ? src.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`) : src;
}
function cloudinarySrcSet(src, widths = CLOUDINARY_WIDTHS) {
  return widths.map((width) => `${cloudinaryImage(src, width)} ${width}w`).join(", ");
}
const INTRO_LINE = "Designing identities people remember.";
const ROTATING = ["BUILDING IDENTITIES PEOPLE REMEMBER.", "DESIGNING VISUALS WITH EMOTION.", "MINIMAL VISUALS. MAXIMUM FEELING.", "CREATING CINEMATIC DIGITAL EXPERIENCES.", "VISUAL IDENTITY FOR THE MODERN INTERNET."];
const KEYWORDS = ["IDENTITY", "EMOTION", "MEMORY", "SYSTEMS", "CINEMA", "CRAFT"];
const PERSPECTIVE = ["GOOD DESIGN CREATES MEMORY.", "VISUALS SHOULD FEEL HUMAN.", "IDENTITY IS MORE THAN AESTHETICS.", "DESIGN SHOULD LEAVE AN IMPRESSION.", "EMOTION MAKES VISUALS MEMORABLE.", "STRONG IDENTITIES FEEL TIMELESS.", "CREATIVITY SHOULD FEEL INTENTIONAL."];
const DISCIPLINES = ["Brand Identity", "Experimental Web Design", "Visual Systems", "UI / UX Design", "Web Design", "Branding"];
const FEATURED = [{
  id: "kyo",
  title: "KYO",
  category: "Brand Identity",
  blurb: "Enter focus. Stay in flow. KYO is the switch that helps you take control of your attention and step into your best state of work.",
  href: "https://www.behance.net/gallery/249820935/KYO",
  image: workKyo
}, {
  id: "ignite",
  title: "IGNITE",
  category: "Brand Identity",
  blurb: "Identity for a German dessert brand — premium, structured, recognizable. Made for adults, built around fame grounded in realism.",
  href: "https://www.behance.net/gallery/211579151/IGNITE-LOGO-DESIGN-German-Desert-Brand",
  image: workIgnite
}, {
  id: "greenpulse",
  title: "GreenPulse",
  category: "Brand Identity",
  blurb: "An identity for a brand where technology and sustainability coexist — built to minimize waste, conserve energy, and promote eco-friendly practices.",
  href: "https://www.behance.net/gallery/207895769/GreenPulse-Logo-Design",
  image: workGreenPulse
}, {
  id: "street-spice",
  title: "Street Spice",
  category: "Brand Identity",
  blurb: "A vibrant fast-food identity for an authentic Mumbai street food chain — quality, authenticity, and a modern twist on the everyday.",
  href: "https://www.behance.net/gallery/206123275/Street-Spice-Logo-Design",
  image: workStreetSpice
}];
function Intro({
  onDone
}) {
  const line = INTRO_LINE;
  const progressBarRef = reactExports.useRef(null);
  const progressLabelRef = reactExports.useRef(null);
  const reduceMotion = useReducedMotion();
  reactExports.useEffect(() => {
    let raf = 0;
    let doneTimer;
    const start = performance.now();
    const duration = 2600;
    const updateProgress = (progress2) => {
      if (progressBarRef.current) progressBarRef.current.style.width = `${progress2 * 100}%`;
      if (progressLabelRef.current) {
        progressLabelRef.current.textContent = `${Math.floor(progress2 * 100).toString().padStart(3, "0")}%`;
      }
    };
    if (reduceMotion) {
      updateProgress(1);
      doneTimer = setTimeout(onDone, 200);
      return () => {
        if (doneTimer) clearTimeout(doneTimer);
      };
    }
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      updateProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else doneTimer = setTimeout(onDone, 500);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [onDone, reduceMotion]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
    opacity: 1
  }, exit: {
    opacity: 0,
    filter: "blur(20px)"
  }, transition: {
    duration: reduceMotion ? 0.2 : 0.6
  }, className: "fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background scanlines overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 top-6 grid grid-cols-2 gap-4 px-5 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground sm:grid-cols-3 sm:px-6 sm:tracking-[0.3em]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "390 — saarthak humbe" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right text-signal sm:text-center", children: "● now loading" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden text-right sm:block", children: "mumbai, india" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-8", children: "[ a creative portfolio ]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h1, { initial: {
        opacity: 0,
        y: 20,
        filter: "blur(10px)"
      }, animate: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)"
      }, transition: {
        duration: reduceMotion ? 0.2 : 1.2,
        ease: [0.22, 1, 0.36, 1]
      }, className: "font-display text-2xl md:text-4xl lg:text-5xl font-light max-w-3xl mx-auto leading-tight tracking-tight", children: [
        "“",
        line,
        "”"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-10 inset-x-0 px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "entering 390" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { ref: progressLabelRef, children: "000%" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px w-full bg-border relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: progressBarRef, className: "absolute inset-y-0 left-0 bg-signal", style: {
        width: "0%"
      } }) })
    ] })
  ] });
}
function Nav() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "fixed top-0 inset-x-0 z-50 mix-blend-difference", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 md:px-10 py-5 text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "font-display text-xl font-semibold tracking-tight", children: [
      "390",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-signal", children: "." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "hidden md:flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.25em]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#work", children: "Work" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#about", children: "About" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#perspective", children: "Perspective" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#contact", children: "Contact" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/archive", className: "font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/40 px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors", children: "Archive →" })
  ] }) });
}
function Hero() {
  const [idx, setIdx] = reactExports.useState(0);
  const reduceMotion = useReducedMotion();
  reactExports.useEffect(() => {
    if (reduceMotion) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % ROTATING.length), 3800);
    return () => clearInterval(t);
  }, [reduceMotion]);
  const heading = ROTATING[idx];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-screen w-full overflow-hidden scanlines flex flex-col justify-between pt-28 pb-10 px-5 md:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-40 -left-40 w-[60vw] h-[60vw] rounded-full bg-signal/15 blur-[160px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-40 -right-20 w-[50vw] h-[50vw] rounded-full bg-[oklch(0.38_0.16_275)]/30 blur-[180px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:80px_80px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center select-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-[40vw] leading-none text-foreground/[0.025] blur-sm", children: "390" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40 mb-1", children: "[ 001 ]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Saarthak Humbe" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40 mb-1", children: "[ 002 ]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Mumbai, India" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40 mb-1", children: "[ 003 ]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "Designer / Age 17" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:block text-right", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40 mb-1", children: "[ 004 ]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-signal", children: "● Available" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-[1600px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-6", children: "/ 001 — introduction" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-medium leading-[0.92] tracking-tight text-[14vw] md:text-[10vw]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { initial: reduceMotion ? false : {
        opacity: 0,
        y: 40,
        filter: "blur(12px)"
      }, animate: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)"
      }, exit: reduceMotion ? void 0 : {
        opacity: 0,
        y: -40,
        filter: "blur(12px)"
      }, transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1]
      }, className: "block", children: heading }, heading) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative grid grid-cols-1 md:grid-cols-12 gap-8 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "md:col-span-5 text-base md:text-lg leading-relaxed text-muted-foreground max-w-md", children: "Saarthak Humbe is a 17-year-old designer from Mumbai focused on brand identity, visual systems, and cinematic digital experiences." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground leading-[2]", children: [
        "Brand Identity / Visual Systems /",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        "Experimental Web / UI · UX"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-3 flex flex-wrap gap-2 md:justify-end", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/archive", className: "group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] bg-foreground text-background px-4 py-3 hover:bg-signal transition-colors", children: [
          "View Work",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "group-hover:translate-x-1 transition-transform", children: "→" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/archive", className: "font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/30 text-foreground px-4 py-3 hover:border-signal hover:text-signal transition-colors", children: "Archive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#about", className: "font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground px-2 py-3 hover:text-foreground transition-colors", children: "About 390" })
      ] })
    ] })
  ] });
}
function Marquee() {
  const items = ["BRAND IDENTITY", "VISUAL SYSTEMS", "EXPERIMENTAL WEB", "MEMORY", "CINEMA", "EMOTION", "390 — SAARTHAK HUMBE"];
  const loop = [...items, ...items, ...items];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-y border-border overflow-hidden py-5 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex whitespace-nowrap marquee-track", children: loop.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-medium text-3xl md:text-5xl mx-8 flex items-center gap-8", children: [
    t,
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-signal text-2xl", children: "✦" })
  ] }, i)) }) });
}
function FloatingKeyword({
  word,
  i
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { initial: {
    opacity: 0,
    y: 20
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    margin: "-50px"
  }, transition: {
    delay: i * 0.07,
    duration: 0.6
  }, className: "font-mono text-[10px] uppercase tracking-[0.3em] px-3 py-1.5 border border-border text-muted-foreground hover:text-signal hover:border-signal transition-colors", children: word });
}
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "about", className: "relative py-32 md:py-48 px-5 md:px-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1600px] mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-8", children: "/ 002 — identity" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h2, { initial: {
      opacity: 0,
      y: 40
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1]
    }, className: "font-display font-medium text-[8vw] md:text-[5.5vw] leading-[0.95] tracking-tight max-w-[18ch] mb-20", children: [
      "A QUIET ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-stroke", children: "OBSESSION" }),
      " WITH HOW THINGS FEEL."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true,
        margin: "-80px"
      }, transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1]
      }, className: "md:col-span-4 md:col-start-1 relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/5] overflow-hidden border border-border bg-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: portrait, srcSet: cloudinarySrcSet(portrait), sizes: "(min-width: 768px) 34vw, 90vw", alt: "Portrait of Saarthak Humbe — designer, 390", width: 1024, height: 1280, loading: "lazy", decoding: "async", className: "absolute inset-0 w-full h-full object-cover grayscale-[40%] contrast-110", style: {
          filter: "grayscale(40%) contrast(1.08) saturate(0.9)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 mix-blend-soft-light", style: {
          background: "linear-gradient(135deg, var(--signal) 0%, transparent 60%)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 left-4 right-4 flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/80", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "portrait / 01" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "mumbai · 2026" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-4 right-4 font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/80", children: "Saarthak Humbe" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-7 md:col-start-6 space-y-8 text-base md:text-lg leading-relaxed text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          "I'm Saarthak — a 17-year-old ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "brand identity designer and graphic designer" }),
          " based in Mumbai. I work on visual identities, logo systems, and experimental web experiences that try to feel something instead of just look like something."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          "My practice sits between branding, editorial, motion, and the quieter parts of the internet. I care about ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "restraint, atmosphere, and the small details" }),
          " that make an identity stay with you — cinematic brand design, modern branding, and visual systems built with intention."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "I work with founders, studios, and personal brands as a freelance designer — building identities that feel intentional, calm, and human." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/40 mb-3", children: "currently working on" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1 text-foreground font-mono text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "— brand identity systems" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "— experimental websites" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "— editorial & visual direction" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "— personal type studies" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-20 flex flex-wrap gap-3", children: KEYWORDS.map((k, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingKeyword, { word: k, i }, k)) })
  ] }) });
}
function ProjectCard({
  p,
  i
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.a, { href: p.href, target: "_blank", rel: "noreferrer noopener", "aria-label": `${p.title} — ${p.category} (opens on Behance)`, initial: {
    opacity: 0,
    y: 40
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    margin: "-100px"
  }, transition: {
    duration: 0.8,
    delay: i * 0.08,
    ease: [0.22, 1, 0.36, 1]
  }, className: "group relative block border border-border bg-card overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/5] overflow-hidden bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: cloudinaryImage(p.image, 960), srcSet: cloudinarySrcSet(p.image), sizes: "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw", alt: `${p.title} — ${p.category} project thumbnail by Saarthak Humbe`, width: 1024, height: 1280, loading: "lazy", decoding: "async", className: "absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-soft-light", style: {
      background: "linear-gradient(135deg, var(--signal) 0%, transparent 60%)"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 scanlines opacity-40" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 left-4 right-4 flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "0",
        i + 1
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p.category })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-medium text-3xl md:text-4xl tracking-tight", children: p.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-sm text-muted-foreground max-w-md", children: p.blurb })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.25em] bg-signal text-background px-2 py-1", children: "↗ Behance" }) })
  ] }) });
}
function Work() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "work", className: "relative py-32 md:py-48 px-5 md:px-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1600px] mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4", children: "/ 003 — archive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-medium text-[10vw] md:text-[6vw] leading-[0.95] tracking-tight", children: [
          "SELECTED",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-stroke", children: "WORK" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/archive", className: "self-start md:self-end font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/30 px-4 py-3 hover:bg-foreground hover:text-background transition-colors", children: "Enter Full Archive →" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5", children: FEATURED.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCard, { p, i }, p.id)) })
  ] }) });
}
function ManifestoLine({
  text,
  i
}) {
  const ref = reactExports.useRef(null);
  const reduceMotion = useReducedMotion();
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const x = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : i % 2 ? [60, -60] : [-60, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], reduceMotion ? [1, 1, 1, 1] : [0.2, 1, 1, 0.2]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ref, style: {
    x,
    opacity
  }, className: "border-b border-border py-6 md:py-8 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-medium text-[9vw] md:text-[7vw] leading-[0.95] tracking-tight whitespace-nowrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-mono text-sm mr-6 align-middle", children: [
      "0",
      i + 1
    ] }),
    text
  ] }) });
}
function Perspective() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "perspective", className: "relative py-32 md:py-48 px-5 md:px-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1600px] mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: "/ 004 — perspective" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60", children: "notes on design" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: PERSPECTIVE.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ManifestoLine, { text: m, i }, m)) })
  ] }) });
}
function Disciplines() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-32 md:py-48 px-5 md:px-10 border-y border-border bg-card/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[1600px] mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-6", children: "/ 005 — disciplines" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-medium text-5xl md:text-6xl leading-[0.95] tracking-tight", children: [
        "FIELDS OF",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        "OPERATION"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 font-mono text-[11px] text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: "A focused practice across" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-signal", children: [
          DISCIPLINES.length,
          " disciplines"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:col-span-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border border-y border-border font-mono", children: DISCIPLINES.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "group flex flex-col gap-3 py-5 cursor-default sm:flex-row sm:items-center sm:justify-between md:py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] uppercase tracking-[0.3em] text-muted-foreground", children: [
          "0",
          i + 1
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl md:text-3xl font-medium tracking-tight text-foreground group-hover:text-signal transition-colors", children: d })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pl-12 text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-signal transition-colors sm:pl-0", children: "available →" })
    ] }, d)) }) })
  ] }) }) });
}
function Contact() {
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [message, setMessage] = reactExports.useState("");
  const [status, setStatus] = reactExports.useState("idle");
  const onSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("sending");
    try {
      const res = await fetch("https://formsubmit.co/ajax/sarthakkhumbe@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `390 — new transmission from ${name}`,
          _template: "table"
        })
      });
      if (!res.ok) throw new Error("network");
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "contact", className: "relative py-32 md:py-48 px-5 md:px-10 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] rounded-full bg-signal/[0.08] blur-[200px]" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-[1600px] mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-8", children: "/ 006 — contact" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-medium text-[14vw] md:text-[10vw] leading-[0.9] tracking-tight", children: [
        "LET'S MAKE",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        "SOMETHING ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-signal", children: "QUIET" }),
        "."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-10 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed", children: "Open to brand identity collaborations, freelance design work, and slow conversations about visual systems. Reach out through any channel below." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-t border-border pt-10", noValidate: true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-5 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "c-name", className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-2", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "c-name", type: "text", required: true, maxLength: 120, value: name, onChange: (e) => setName(e.target.value), className: "w-full bg-transparent border-b border-border focus:border-signal outline-none py-3 font-display text-xl text-foreground placeholder:text-foreground/30 transition-colors", placeholder: "Your name" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "c-email", className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-2", children: "Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "c-email", type: "email", required: true, maxLength: 200, value: email, onChange: (e) => setEmail(e.target.value), className: "w-full bg-transparent border-b border-border focus:border-signal outline-none py-3 font-display text-xl text-foreground placeholder:text-foreground/30 transition-colors", placeholder: "you@domain.com" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-7 flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "c-message", className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-2", children: "Message" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { id: "c-message", required: true, maxLength: 2e3, rows: 6, value: message, onChange: (e) => setMessage(e.target.value), className: "w-full flex-1 bg-transparent border border-border focus:border-signal outline-none p-4 font-display text-lg text-foreground placeholder:text-foreground/30 transition-colors resize-none", placeholder: "Tell me about the project, the feeling, the ambition…" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex flex-wrap items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] min-h-[1em]", children: [
              status === "sending" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "● transmitting…" }),
              status === "sent" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-signal", children: "● signal transmitted successfully." }),
              status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "● transmission failed — try email instead." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: status === "sending", className: "group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] bg-foreground text-background px-6 py-4 hover:bg-signal transition-colors disabled:opacity-50", children: [
              status === "sending" ? "Sending" : "Transmit",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "group-hover:translate-x-1 transition-transform", children: "→" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4 border-t border-border pt-5", children: "channels" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid grid-cols-1", children: [{
          label: "Email",
          value: "sarthakkhumbe@gmail.com",
          href: "mailto:sarthakkhumbe@gmail.com",
          external: false
        }, {
          label: "Instagram",
          value: "@saarthak.design",
          href: "https://www.instagram.com/saarthak.design/",
          external: true
        }, {
          label: "Behance",
          value: "behance.net/saarthagaming",
          href: "https://www.behance.net/saarthagaming",
          external: true
        }, {
          label: "YouTube",
          value: "youtube.com/@390",
          href: "https://www.youtube.com/channel/UCP7JoU8EVxl6XAF-ILGunSA",
          external: true
        }, {
          label: "LinkedIn",
          value: "linkedin.com/in/saarthak-humbe",
          href: "https://linkedin.com/in/saarthak-humbe-4662253a0",
          external: true
        }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: s.href, ...s.external ? {
          target: "_blank",
          rel: "noreferrer noopener"
        } : {}, "aria-label": `${s.label}: ${s.value}`, className: "group relative flex min-w-0 flex-col gap-2 border-b border-border/60 py-6 hover:border-signal transition-colors sm:flex-row sm:items-baseline sm:justify-between md:py-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-signal transition-colors", children: s.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 break-all font-display text-xl tracking-tight text-foreground transition-all duration-500 group-hover:text-signal sm:break-normal sm:text-right sm:group-hover:translate-x-[-6px] md:text-3xl", children: [
            s.value,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-50 ml-2", children: "↗" })
          ] })
        ] }) }, s.label)) })
      ] })
    ] })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "border-t border-border px-5 md:px-10 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1600px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40", children: "© MMXXVI" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground mt-1", children: "390 / Saarthak Humbe" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40", children: "Location" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground mt-1", children: "Mumbai, India" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40", children: "Status" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-signal mt-1", children: "● Open to work" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40", children: "Designed by" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground mt-1", children: "390 — with care" })
    ] })
  ] }) });
}
function CinematicCursor() {
  const dotRef = reactExports.useRef(null);
  const ringRef = reactExports.useRef(null);
  const labelRef = reactExports.useRef(null);
  const [enabled, setEnabled] = reactExports.useState(false);
  const reduceMotion = useReducedMotion();
  reactExports.useEffect(() => {
    return;
  }, [reduceMotion]);
  if (!enabled) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: dotRef, className: "pointer-events-none fixed top-0 left-0 z-[300] w-1.5 h-1.5 rounded-full bg-signal mix-blend-difference" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: ringRef, className: "pointer-events-none fixed top-0 left-0 z-[299] flex items-center justify-center rounded-full border border-signal/60 backdrop-blur-[2px] transition-[width,height,background-color,opacity] duration-300 data-[hover='1']:w-20 data-[hover='1']:h-20 data-[hover='1']:bg-signal/15 w-9 h-9", style: {
      boxShadow: "0 0 30px -8px var(--signal)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { ref: labelRef, className: "font-mono text-[9px] uppercase tracking-[0.25em] text-foreground" }) })
  ] });
}
function Index() {
  const [ready, setReady] = reactExports.useState(false);
  reactExports.useEffect(() => {
    return;
  }, []);
  const handleDone = () => {
    try {
      sessionStorage.setItem("390-intro-seen", "1");
    } catch {
    }
    setReady(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: !ready && /* @__PURE__ */ jsxRuntimeExports.jsx(Intro, { onDone: handleDone }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CinematicCursor, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Nav, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Marquee, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(About, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Work, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Perspective, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Disciplines, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Contact, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
    ] })
  ] });
}
export {
  Index as component
};
