document.addEventListener("DOMContentLoaded", function() {

  document.querySelectorAll(".image-row img").forEach(img => {

    function setRatio() {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        const ratio = img.naturalWidth / img.naturalHeight;
        img.closest("a").style.flex = `${ratio} 1 0`;
      }
    }

    if (img.complete) {
      setRatio();
    } else {
      img.addEventListener("load", setRatio);
    }

  });

});