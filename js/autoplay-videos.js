(function () {
  "use strict";

  function playVideo(video) {
    if (!video || !video.paused) return;

    var playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === "function") {
      playAttempt.catch(function () {
        // Browsers can still defer autoplay until the first interaction.
      });
    }
  }

  function prepareVideo(video) {
    video.muted = true;
    video.defaultMuted = true;
    video.autoplay = true;
    video.playsInline = true;

    video.setAttribute("muted", "");
    video.setAttribute("autoplay", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    if (!video.hasAttribute("preload")) {
      video.setAttribute("preload", "auto");
    }

    if (video.readyState >= 2) {
      playVideo(video);
    } else {
      video.addEventListener(
        "canplay",
        function () {
          playVideo(video);
        },
        { once: true }
      );
    }

    setTimeout(function () {
      playVideo(video);
    }, 250);
  }

  function prepareAutoplayVideos() {
    document.querySelectorAll("video[autoplay]").forEach(prepareVideo);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", prepareAutoplayVideos);
  } else {
    prepareAutoplayVideos();
  }

  window.addEventListener("pageshow", prepareAutoplayVideos);

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      prepareAutoplayVideos();
    }
  });

  ["pointerdown", "touchstart", "keydown"].forEach(function (eventName) {
    window.addEventListener(eventName, prepareAutoplayVideos, {
      once: true,
      passive: true,
    });
  });
})();
