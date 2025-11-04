import { useEffect, useRef } from "react";
import "./RobotModel.css";

function RobotModel() {
  const splineViewerRef = useRef(null);

  useEffect(() => {
    // Load Spline viewer script dynamically
    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://unpkg.com/@splinetool/viewer@1.10.89/build/spline-viewer.js";
    document.body.appendChild(script);

    // Hide watermark after Spline loads
    const hideWatermark = () => {
      const splineViewer = splineViewerRef.current;
      if (splineViewer) {
        // Hide watermark in shadow DOM
        const shadowRoot = splineViewer.shadowRoot;
        if (shadowRoot) {
          // Hide watermark elements in shadow DOM
          const watermarks = shadowRoot.querySelectorAll(
            '[class*="watermark"], [class*="badge"], [id*="watermark"], [class*="spline"], [class*="built"]'
          );
          watermarks.forEach(el => {
            el.style.display = 'none';
            el.style.visibility = 'hidden';
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
          });

          // Also search all elements
          const allElements = shadowRoot.querySelectorAll('*');
          allElements.forEach(el => {
            const className = (el.className?.toString() || '').toLowerCase();
            const id = (el.id || '').toLowerCase();
            const text = el.textContent?.toLowerCase() || '';

            if (
              className.includes('watermark') ||
              className.includes('badge') ||
              className.includes('spline') && text.includes('built') ||
              id.includes('watermark') ||
              text.includes('built with spline')
            ) {
              el.style.display = 'none';
              el.style.visibility = 'hidden';
              el.style.opacity = '0';
              el.style.pointerEvents = 'none';
            }
          });
        }

        // Also check for watermark as direct child or in the DOM
        const directWatermarks = document.querySelectorAll(
          '.robot-model ~ *[class*="watermark"], .robot-model ~ *[class*="badge"], spline-viewer ~ *'
        );
        directWatermarks.forEach(el => {
          const text = el.textContent?.toLowerCase() || '';
          if (text.includes('built with spline') || text.includes('spline')) {
            el.style.display = 'none';
            el.style.visibility = 'hidden';
            el.style.opacity = '0';
          }
        });
      }
    };

    // MutationObserver to watch for dynamically added watermark
    const observer = new MutationObserver(() => {
      hideWatermark();
    });

    // Start observing when component mounts
    const startObserving = () => {
      if (splineViewerRef.current) {
        // Observe the spline-viewer element
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: false
        });
      }
    };

    // Try to hide watermark multiple times as Spline loads
    const interval = setInterval(() => {
      hideWatermark();
      if (splineViewerRef.current?.shadowRoot) {
        startObserving();
      }
    }, 100);

    // Start observing after a short delay
    setTimeout(startObserving, 500);

    // Also try after a delay
    const timeout = setTimeout(() => {
      hideWatermark();
      clearInterval(interval);
    }, 3000);

    return () => {
      // Cleanup
      observer.disconnect();
      clearInterval(interval);
      clearTimeout(timeout);
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <spline-viewer
      ref={splineViewerRef}
      data-aos="fade-zoom-in"
      data-aos-easing="ease-in-back"
      data-aos-delay="300"
      data-aos-offset="0"
      className="robot-model"
      url="https://prod.spline.design/R4AlzxZr07-Ythmw/scene.splinecode"
    ></spline-viewer>
  );
}

export default RobotModel;
