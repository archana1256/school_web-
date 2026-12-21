export const animationConfig = {
    duration: {
      fast: 0.35,
      normal: 0.7,
      slow: 1.2,
      hero: 1.5,
    },
  
    ease: {
      default: "power3.out",
      smooth: "power2.inOut",
      reveal: "power4.out",
    },
  
    stagger: {
      fast: 0.08,
      normal: 0.12,
      slow: 0.2,
    },
  
    scroll: {
      start: "top 85%",
      end: "bottom 20%",
    },
  } as const;