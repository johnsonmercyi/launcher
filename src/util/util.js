export function animate(
  el,
  delay,
  duration,
  iterations,
  easing = "ease-in-out",
  frames = [],
  onFinish = () => { },
  onFinishDelay
) {
  let keyframes = new KeyframeEffect(el, frames, {
    id: "animate_element_",
    easing: easing,
    iterations: iterations,
    fill: "forwards",
    duration: duration,
    delay: delay,
  });

  let animation = new Animation(keyframes, document.timeline);
  animation.play();

  if (onFinish) {
    if (onFinishDelay) {
      setTimeout(() => {
        onFinish();
      }, delay + onFinishDelay);
    } else {
      setTimeout(() => {
        onFinish();
      }, delay + duration);
    }
  }

  return animation;
}

export function setElementStyle(element, property, value) {
  element.style[property] = value;
}

export function setAllElementStyle(property, value, ...elements) {
  for (let i = 0; i < elements.length; i++)
    elements[i].style[property] = value;
}