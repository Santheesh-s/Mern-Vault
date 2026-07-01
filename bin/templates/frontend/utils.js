// Frontend utility templates

export const alertsTemplate = () => `import Swal from 'sweetalert2';

/**
 * SweetAlert2 unified wrapper utilities.
 * Provides consistent, beautiful alerts across the entire application.
 */

// ─── Success Toast ──────────────────────────────────────────
export const showSuccessToast = (message, timer = 3000) => {
  return Swal.fire({
    toast: true,
    position: 'top-end',
    icon: 'success',
    title: message,
    showConfirmButton: false,
    timer,
    timerProgressBar: true,
    customClass: {
      popup: 'colored-toast',
    },
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer);
      toast.addEventListener('mouseleave', Swal.resumeTimer);
    },
  });
};

// ─── Error Alert ────────────────────────────────────────────
export const showErrorAlert = (title = 'Oops!', message = 'Something went wrong.') => {
  return Swal.fire({
    icon: 'error',
    title,
    text: message,
    confirmButtonColor: '#6366f1',
    background: document.documentElement.classList.contains('dark') ? '#1e293b' : '#fff',
    color: document.documentElement.classList.contains('dark') ? '#e2e8f0' : '#1e293b',
  });
};

// ─── Network Error Alert ────────────────────────────────────
export const showNetworkError = () => {
  return Swal.fire({
    icon: 'warning',
    title: 'Connection Lost',
    text: 'Unable to reach the server. Please check your internet connection and try again.',
    confirmButtonColor: '#6366f1',
    background: document.documentElement.classList.contains('dark') ? '#1e293b' : '#fff',
    color: document.documentElement.classList.contains('dark') ? '#e2e8f0' : '#1e293b',
  });
};

// ─── Destructive Confirmation Modal ─────────────────────────
export const showConfirmDialog = async ({
  title = 'Are you sure?',
  text = 'This action cannot be undone.',
  confirmText = 'Yes, proceed',
  cancelText = 'Cancel',
  icon = 'warning',
} = {}) => {
  const result = await Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#6b7280',
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    background: document.documentElement.classList.contains('dark') ? '#1e293b' : '#fff',
    color: document.documentElement.classList.contains('dark') ? '#e2e8f0' : '#1e293b',
    reverseButtons: true,
  });

  return result.isConfirmed;
};

// ─── Info Alert ─────────────────────────────────────────────
export const showInfoAlert = (title, message) => {
  return Swal.fire({
    icon: 'info',
    title,
    text: message,
    confirmButtonColor: '#6366f1',
    background: document.documentElement.classList.contains('dark') ? '#1e293b' : '#fff',
    color: document.documentElement.classList.contains('dark') ? '#e2e8f0' : '#1e293b',
  });
};
`;
