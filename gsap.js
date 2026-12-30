
var tl = gsap.timeline();

  tl.to("#box1", {
    x: 1200,
    delay: 2,
    duration: 1.3,
    rotate: 360
  });

  tl.to("#box2", {
    x: 1200,
    duration: 1.3
  });

  tl.to("#box3", {
    x: 1200,
    duration: 1.3,
    borderRadius:100
  });