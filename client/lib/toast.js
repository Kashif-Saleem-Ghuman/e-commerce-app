import { toast } from 'react-toastify';

// Default toast configuration
const defaultConfig = {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
};

/**
 * @description Show a toast notification
 * @param {string} type - The type of toast to show
 * @param {string} message - The message to show in the toast
 * @param {Object} config - The configuration for the toast
 * @returns {string} The id of the toast
 */
export const showToast = (type, message, config = {}) => {
  // Validate toast type
  const validTypes = ['success', 'error', 'warning', 'info', 'loading'];
  
  if (!validTypes.includes(type)) {
    console.warn(`Invalid toast type: ${type}. Using 'info' instead.`);
    type = 'info';
  }

  const finalConfig = { ...defaultConfig, ...config };

  if (type === 'loading') {
    return toast.loading(message, finalConfig);
  }

  return toast[type](message, finalConfig);
};

// Export the toast object for advanced usage
export { toast };
