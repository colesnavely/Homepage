let idleTimeout;
    const idleDuration = 5000; // 5 seconds

    // Adding .idle, removing .active
    function setIdleState() {
      // document.querySelector("body").classList.add("body-idle");
      // document.querySelector("img").classList.add("img-idle");
      // document.querySelector(".link").classList.add("link-idle");
      // document.querySelector(".blink-top").classList.add("blink-top-idle");
      // document.querySelector(".blink-solid-top").classList.add("blink-solid-top-idle");
      // document.querySelector(".blink-bottom").classList.add("blink-bottom-idle");
      // document.querySelector(".blink-solid-bottom").classList.add("blink-solid-bottom-idle");
      // document.querySelector(".fuzzy").classList.add("fuzzy-idle");

      $("body").addClass("body-idle");
      $("img").addClass("img-idle");
      $(".link").addClass("link-idle");
      $(".blink-top").addClass("blink-top-idle");
      $(".blink-solid-top").addClass("blink-solid-top-idle");
      $(".blink-bottom").addClass("blink-bottom-idle");
      $(".blink-solid-bottom").addClass("blink-solid-bottom-idle");
      $(".fuzzy").addClass("fuzzy-idle");
    }

    // Adding .active, removing .idle
    function resetIdleTimer() {
      // document.querySelector("body").classList.remove("body-idle");
      // document.querySelector("img").classList.remove("img-idle");
      // document.querySelector(".link").classList.remove("link-idle");
      // document.querySelector(".blink-top").classList.remove("blink-top-idle");
      // document.querySelector(".blink-solid-top").classList.remove("blink-solid-top-idle");
      // document.querySelector(".blink-bottom").classList.remove("blink-bottom-idle");
      // document.querySelector(".blink-solid-bottom").classList.remove("blink-solid-bottom-idle");
      // document.querySelector(".fuzzy").classList.remove("fuzzy-idle");

      $("body").removeClass("body-idle");
      $("img").removeClass("img-idle");
      $(".link").removeClass("link-idle");
      $(".blink-top").removeClass("blink-top-idle");
      $(".blink-solid-top").removeClass("blink-solid-top-idle");
      $(".blink-bottom").removeClass("blink-bottom-idle");
      $(".blink-solid-bottom").removeClass("blink-solid-bottom-idle");
      $(".fuzzy").removeClass("fuzzy-idle");


      clearTimeout(idleTimeout);
      idleTimeout = setTimeout(setIdleState, idleDuration);
    }

    // Events that count as activity - without scroll
    // const activityEvents = ['mousemove', 'keydown', 'mousedown', 'touchstart'];

    // With scroll
    const activityEvents = ['mousemove', 'keydown', 'mousedown', 'touchstart', 'scroll'];

    activityEvents.forEach(event => {
      window.addEventListener(event, resetIdleTimer);
    });

    // Start timer on page load
    resetIdleTimer();

    // Links, aka onclick events
    function gb(){
      document.querySelector(".gb").classList.toggle("reveal");
    }

    function tp(){
      document.querySelector(".tp").classList.toggle("reveal");
    }

    function sl(){
      document.querySelector(".sl").classList.toggle("reveal");
    }

    function rb(){
      document.querySelector(".rb").classList.toggle("reveal");
    }

    function sc(){
      document.querySelector(".sc").classList.toggle("reveal");
    }

    function pf(){
      document.querySelector(".pf").classList.toggle("reveal");
    }

    function bl(){
      document.querySelector(".bl").classList.toggle("reveal");
    }

    function ag(){
      document.querySelector(".ag").classList.toggle("reveal");
    }

    function rx(){
      document.querySelector(".rx").classList.toggle("reveal");
    }

    function ri(){
      document.querySelector(".ri").classList.toggle("reveal");
    }

    function tl(){
      document.querySelector(".tl").classList.toggle("reveal");
    }

    function md(){
      document.querySelector(".md").classList.toggle("reveal");
    }

    function kw(){
      document.querySelector(".kw").classList.toggle("reveal");
    }

    function wg(){
      document.querySelector(".wg").classList.toggle("reveal");
    }

    function uf(){
      document.querySelector(".uf").classList.toggle("reveal");
    }

    function cs(){
      document.querySelector(".cs").classList.toggle("reveal");
    }

    function ml(){
      document.querySelector(".ml").classList.toggle("reveal");
    }

    function pa(){
      document.querySelector(".pa").classList.toggle("reveal");
    }

    function pk(){
      document.querySelector(".pk").classList.toggle("reveal");
    }

    function vk(){
      document.querySelector(".vk").classList.toggle("reveal");
    }

    function ce(){
      document.querySelector(".ce").classList.toggle("reveal");
    }

    function bb(){
      document.querySelector(".bb").classList.toggle("reveal");
    }

    function bd(){
      document.querySelector(".bd").classList.toggle("reveal");
    }

    function hd(){
      document.querySelector(".hd").classList.toggle("reveal");
    }

    function gd(){
      document.querySelector(".gd").classList.toggle("reveal");
    }