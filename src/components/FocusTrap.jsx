import React, { useEffect, useRef } from 'react';

const FocusTrap = ({ children, isActive = true }) => {
  const trapRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const trapElement = trapRef.current;
    if (!trapElement) return;

    const focusableElements = trapElement.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTabKey = (e) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    const handleEscapeKey = (e) => {
      if (e.key === 'Escape') {
        const closeButton = trapElement.querySelector('[data-close]');
        if (closeButton) {
          closeButton.click();
        }
      }
    };

    trapElement.addEventListener('keydown', handleTabKey);
    trapElement.addEventListener('keydown', handleEscapeKey);

    // Focus first element
    if (firstElement) {
      firstElement.focus();
    }

    return () => {
      trapElement.removeEventListener('keydown', handleTabKey);
      trapElement.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isActive]);

  return <div ref={trapRef}>{children}</div>;
};

export default FocusTrap;
