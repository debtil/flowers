"use strict";

const createElements = (container, amount, className, styleFactory) => {
  if (!container) return;

  const fragment = document.createDocumentFragment();

  for (let index = 0; index < amount; index += 1) {
    const element = document.createElement("span");
    element.className = className;

    const styles = styleFactory(index);
    Object.entries(styles).forEach(([property, value]) => {
      element.style.setProperty(property, value);
    });

    fragment.appendChild(element);
  }

  container.appendChild(fragment);
};

const randomBetween = (minimum, maximum) =>
  minimum + Math.random() * (maximum - minimum);

window.addEventListener("DOMContentLoaded", () => {
  createElements(document.querySelector("#stars"), 68, "star", () => ({
    "--size": `${randomBetween(1, 3.2).toFixed(2)}px`,
    "--duration": `${randomBetween(2.2, 5.5).toFixed(2)}s`,
    "--delay": `${randomBetween(-5, 0).toFixed(2)}s`,
    left: `${randomBetween(2, 98).toFixed(2)}%`,
    top: `${randomBetween(2, 68).toFixed(2)}%`
  }));

  createElements(document.querySelector("#fireflies"), 18, "firefly", () => ({
    "--x": `${randomBetween(4, 96).toFixed(2)}%`,
    "--y": `${randomBetween(45, 91).toFixed(2)}%`,
    "--size": `${randomBetween(3, 6.5).toFixed(2)}px`,
    "--duration": `${randomBetween(4.5, 8).toFixed(2)}s`,
    "--delay": `${randomBetween(-8, 0).toFixed(2)}s`,
    "--drift-x": `${randomBetween(-7, 7).toFixed(2)}vmin`
  }));

  createElements(document.querySelector("#grass"), 76, "grass-blade", () => ({
    "--x": `${randomBetween(0, 100).toFixed(2)}%`,
    "--height": `${randomBetween(5, 17).toFixed(2)}vmin`,
    "--rotation": `${randomBetween(-22, 22).toFixed(2)}deg`,
    "--opacity": randomBetween(0.35, 0.95).toFixed(2),
    "--duration": `${randomBetween(2.6, 5).toFixed(2)}s`,
    "--delay": `${randomBetween(-5, 0).toFixed(2)}s`
  }));
});

window.addEventListener("load", () => {
  window.setTimeout(() => {
    document.body.classList.remove("not-loaded");
  }, 350);
});
