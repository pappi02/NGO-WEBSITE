import { useEffect, useCallback } from 'react';

const useKeyboardNavigation = () => {
  const handleKeyboardNavigation = useCallback((event) => {
    // Skip if user is typing in an input or textarea
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
      return;
    }

    switch (event.key) {
      case 'Tab':
        // Enhanced tab navigation
        if (event.shiftKey) {
          // Shift+Tab: Previous focusable element
          handleShiftTab();
        } else {
          // Tab: Next focusable element
          handleTab();
        }
        break;
      case 'Escape':
        // Escape: Close modals or menus
        handleEscape();
        break;
      case 'ArrowUp':
      case 'ArrowDown':
        // Arrow keys: Navigate dropdowns or lists
        handleArrowKeys(event);
        break;
      case 'Enter':
      case ' ':
        // Enter or Space: Activate buttons or links
        handleActivation(event);
        break;
      default:
        break;
    }
  }, []);

  const handleShiftTab = () => {
    // Custom shift+tab handling if needed
  };

  const handleTab = () => {
    // Custom tab handling if needed
  };

  const handleEscape = () => {
    // Close any open modals or dropdowns
    const modals = document.querySelectorAll('[role="dialog"], [data-modal]');
    modals.forEach(modal => {
      const closeButton = modal.querySelector('[data-close], [aria-label="Close"]');
      if (closeButton) closeButton.click();
    });
  };

  const handleArrowKeys = (event) => {
    const target = event.target;
    const isInMenu = target.closest('[role="menu"], [role="listbox"]');
    
    if (isInMenu) {
      event.preventDefault();
      const items = isInMenu.querySelectorAll('[role="menuitem"], [role="option"]');
      const currentIndex = Array.from(items).indexOf(document.activeElement);
      
      if (currentIndex !== -1) {
        const nextIndex = event.key === 'ArrowDown' 
          ? (currentIndex + 1) % items.length 
          : (currentIndex - 1 + items.length) % items.length;
        items[nextIndex]?.focus();
      }
    }
  };

  const handleActivation = (event) => {
    const target = event.target;
    
    // Handle custom activation for elements with data-activate
    if (target.hasAttribute('data-activate')) {
      event.preventDefault();
      const action = target.getAttribute('data-activate');
      
      switch (action) {
        case 'menu':
          target.setAttribute('aria-expanded', 
            target.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'
          );
          break;
        case 'modal':
          const modalId = target.getAttribute('data-modal-target');
          const modal = document.getElementById(modalId);
          if (modal) {
            modal.showModal?.() || modal.classList.add('open');
          }
          break;
        default:
          break;
      }
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    return () => {
      document.removeEventListener('keydown', handleKeyboardNavigation);
    };
  }, [handleKeyboardNavigation]);

  return null;
};

export default useKeyboardNavigation;
