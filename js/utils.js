export function getTypeIcon(type) {
  const icons = {
    'PC Gaming': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 32c-88.4 0-160 71.6-160 160s71.6 160 160 160 160-71.6 160-160S344.4 32 256 32zm64 224h-32v32h-64v-32h-32v-64h32v-32h64v32h32v64z"/>
    </svg>`,
    'Console': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M480 256c0-123.7-100.3-224-224-224S32 132.3 32 256s100.3 224 224 224 224-100.3 224-224zM96 256c0-88.4 71.6-160 160-160s160 71.6 160 160-71.6 160-160 160S96 344.4 96 256zm128-32h-32v32H160v32h32v32h32v-32h32v-32h-32v-32zm96-32c-17.7 0-32 14.3-32 32s14.3 32 32 32 32-14.3 32-32-14.3-32-32-32z"/>
    </svg>`,
    'Retro': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M464 256c0-114.9-93.1-208-208-208S48 141.1 48 256s93.1 208 208 208 208-93.1 208-208zM0 256C0 114.6 114.6 0 256 0s256 114.6 256 256-114.6 256-256 256S0 397.4 0 256zm192-96v192h128V160H192z"/>
    </svg>`,
    'Achievement': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 32l64 128 144 16-112 96 32 144-128-80-128 80 32-144-112-96 144-16z"/>
    </svg>`,
    'Setup': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M487.4 315.7l-42.6-24.6c4.3-23.2 4.3-47 0-70.2l42.6-24.6c4.9-2.8 7.1-8.6 5.5-14-11.1-35.6-30-67.8-54.7-94.6-3.8-4.1-10-5.1-14.8-2.3L380.8 110c-17.9-15.4-38.5-27.3-60.8-35.1V25.8c0-5.6-3.9-10.5-9.4-11.7-36.7-8.2-74.3-7.8-109.2 0-5.5 1.2-9.4 6.1-9.4 11.7V75c-22.2 7.9-42.8 19.8-60.8 35.1L88.7 85.5c-4.9-2.8-11-1.9-14.8 2.3-24.7 26.7-43.6 58.9-54.7 94.6-1.7 5.4.6 11.2 5.5 14L67.3 221c-4.3 23.2-4.3 47 0 70.2l-42.6 24.6c-4.9 2.8-7.1 8.6-5.5 14 11.1 35.6 30 67.8 54.7 94.6 3.8 4.1 10 5.1 14.8 2.3l42.6-24.6c17.9 15.4 38.5 27.3 60.8 35.1v49.2c0 5.6 3.9 10.5 9.4 11.7 36.7 8.2 74.3 7.8 109.2 0 5.5-1.2 9.4-6.1 9.4-11.7v-49.2c22.2-7.9 42.8-19.8 60.8-35.1l42.6 24.6c4.9 2.8 11 1.9 14.8-2.3 24.7-26.7 43.6-58.9 54.7-94.6 1.5-5.5-.7-11.3-5.6-14.1zM256 336c-44.1 0-80-35.9-80-80s35.9-80 80-80 80 35.9 80 80-35.9 80-80 80z"/>
    </svg>`,
    'RGB': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 32C132.3 32 32 132.3 32 256s100.3 224 224 224 224-100.3 224-224S379.7 32 256 32zm0 384c-88.4 0-160-71.6-160-160S167.6 96 256 96s160 71.6 160 160-71.6 160-160 160zm-32-232v144c0 13.3 10.7 24 24 24s24-10.7 24-24V184c0-13.3-10.7-24-24-24s-24 10.7-24 24z"/>
    </svg>`,
    'Streaming': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 32c-88.4 0-160 71.6-160 160 0 76.3 53.5 140.1 124.8 156.2 3.4.8 6.8 1.5 10.2 2.1V224h50v126.3c3.4-.6 6.8-1.3 10.2-2.1C362.5 332.1 416 268.3 416 192c0-88.4-71.6-160-160-160zm0 272c-61.9 0-112-50.1-112-112s50.1-112 112-112 112 50.1 112 112-50.1 112-112 112z"/>
    </svg>`,
    'Collector': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M464 256c0-114.9-93.1-208-208-208S48 141.1 48 256s93.1 208 208 208 208-93.1 208-208zM0 256C0 114.6 114.6 0 256 0s256 114.6 256 256-114.6 256-256 256S0 397.4 0 256zm-32-32h64v64h64v64h-64v64h-64v-64h-64v-64h64v-64z"/>
    </svg>`,
    'Melbourne': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 32l160 96v160l-160 96-160-96V128l160-96zm0 44.9L140.1 160 256 243.1 371.9 160 256 76.9zM96 150.3v134.4l140.1 83.2V233.5L96 150.3zm320 0l-140.1 83.2v134.4l140.1-83.2V150.3z"/>
    </svg>`,
    'Mobile': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 32C132.3 32 32 132.3 32 256s100.3 224 224 224 224-100.3 224-224S379.7 32 256 32zm0 384c-88.4 0-160-71.6-160-160S167.6 96 256 96s160 71.6 160 160-71.6 160-160 160zm-32-232v144c0 13.3 10.7 24 24 24s24-10.7 24-24V184c0-13.3-10.7-24-24-24s-24 10.7-24 24z"/>
    </svg>`,
    'sky': `<svg viewBox="0 0 64 64">
      <path fill="currentColor" d="M20 40a12 12 0 0 1 24 0c3.3 0 6-2.7 6-6 0-3.3-2.7-6-6-6H20c-3.3 0-6 2.7-6 6 0 3.3 2.7 6 6 6z"/>
    </svg>`,
    'flora': `<svg viewBox="0 0 64 64">
      <path fill="currentColor" d="M32 4C16 4, 8 20, 8 32s8 20, 24 20, 24-8, 24-20S48 4, 32 4z"/>
    </svg>`,
    'elemental': `<svg viewBox="0 0 64 64">
      <path fill="currentColor" d="M32 4C22 4, 12 24, 32 60c20-36 10-56 0-56z"/>
    </svg>`,
    'celestial': `<svg viewBox="0 0 64 64">
      <path fill="currentColor" d="M32 4l7 20 20 3-14 14 3 20-18-10-18 10 3-20L5 27l20-3z"/>
    </svg>`,
    'light': `<svg viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="12" fill="currentColor"/>
      <g stroke="currentColor" stroke-width="2">
        <line x1="32" y1="4" x2="32" y2="14"/>
        <line x1="32" y1="50" x2="32" y2="60"/>
        <line x1="4" y1="32" x2="14" y2="32"/>
        <line x1="50" y1="32" x2="60" y2="32"/>
        <line x1="12" y1="12" x2="18" y2="18"/>
        <line x1="46" y1="46" x2="52" y2="52"/>
        <line x1="12" y1="52" x2="18" y2="46"/>
        <line x1="46" y1="18" x2="52" y2="12"/>
      </g>
    </svg>`
  };
  
  return icons[type] || `<svg viewBox="0 0 512 512"><path fill="currentColor" d="M256 96c-88.4 0-160 71.6-160 160s71.6 160 160 160 160-71.6 160-160S344.4 96 256 96z"/></svg>`;
}

export function getTypeColor(type) {
  const colors = {
    'pc gaming': '#FF4422',
    'console': '#3399FF',
    'retro': '#FFCC33',
    'achievement': '#FFD700',
    'setup': '#4A90E2',
    'rgb': '#FF00FF',
    'streaming': '#9146FF',
    'collector': '#50C878',
    'melbourne': '#000000',
    'mobile': '#FF69B4',
    'sky': '#87CEEB',
    'flora': '#32CD32',
    'elemental': '#FF8C00',
    'celestial': '#DAA520',
    'light': '#FFFFE0'
  };
  
  return colors[type.toLowerCase()] || '#999999';
}

export function showToast(message, isError = false) {
  const toast = document.createElement('div');
  toast.className = `toast ${isError ? 'error' : 'success'}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Remove after animation
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}