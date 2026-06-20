const box = document.querySelector(".box");

function animate(element, keyframes, options) {
  return element.animate(keyframes, options).finished;
}

async function playAnimations() {
  try {
    await animate(
      box,
      [{ transform: "translateX(0)" }, { transform: "translateX(300px)" }],
      { duration: 1000, fill: "forwards" }
    );

    await animate(
      box,
      [{ transform: "translateX(300px)" }, { transform: "translateX(300px) translateY(200px)" }],
      { duration: 1000, fill: "forwards" }
    );

    await animate(
      box,
      [{ transform: "translateX(300px) translateY(200px)" }, { transform: "translateX(0) translateY(200px)" }],
      { duration: 1000, fill: "forwards" }
    );

    await animate(
      box,
      [{ transform: "translateX(0) translateY(200px)" }, { transform: "translateX(0) translateY(0)" }],
      { duration: 1000, fill: "forwards" }
    );

    console.log("Animation sequence complete!");
  } catch (err) {
    console.error(err);
  }
}

playAnimations();