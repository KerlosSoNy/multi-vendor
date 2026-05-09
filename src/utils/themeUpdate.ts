import axiosInstance from "./axios/axsionInstance";
import { setFooterData } from "./redux/slices/footerSlice";
import { setWebDetails } from "./redux/slices/mainSiteDetails";
import store from "./redux/store";


function hexToRgba(hex: string): string {
  hex = hex.replace(/^#/, '');

  // Handle short hex (like #FFF)
  if (hex.length === 3) {
    hex = hex.split('').map(ch => ch + ch).join('');
  }

  // Handle without alpha (#RRGGBB)
  if (hex.length === 6) {
    hex += 'FF'; // assume full opacity
  }

  if (hex.length !== 8) {
    throw new Error('Invalid hex color format');
  }

  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const a = parseInt(hex.slice(6, 8), 16) / 255;

  return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
}

/**
 * @param {object} colors - Object with color values in hex format
 */
export function updateThemeColors(colors: any) {

  const root = document.documentElement;
  document.title = colors?.platform_name;
  // Light
  if (colors?.platform_light_theme?.primary_color) {
    root.style.setProperty('--color-main-color', hexToRgba(`#${colors?.platform_light_theme?.primary_color.slice(2)}`));
  }
  if (colors?.platform_light_theme?.secondary_color) {
    root.style.setProperty('--color-second-color',`#${colors?.platform_light_theme?.secondary_color.slice(2)}`);
  }
  
  if (colors?.platform_light_theme.third_color) {
    root.style.setProperty('--color-third-color', `#${colors?.platform_light_theme?.third_color.slice(2)}`);
  }
  // Dark
  if (colors?.platform_light_theme?.primary_color) {
    root.style.setProperty('--color-dark-main-color', `#${colors?.platform_light_theme?.primary_color.slice(2)}`);
  }
  if (colors?.platform_light_theme?.secondary_color) {
    root.style.setProperty('--color-dark-second-color', `#${colors?.platform_light_theme?.secondary_color.slice(2)}`);
  }
  
  if (colors?.platform_light_theme.third_color) {
    root.style.setProperty('--color-dark-third-color', `#${colors?.platform_light_theme?.third_color.slice(2)}`);
  }
}

/**
 * Initializes theme from backend
 */
export async function initTheme() {
  try {
    const response = await axiosInstance.get(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/settings`);
    const themeData = response.data.data;
    store.dispatch(setFooterData(themeData));
    store.dispatch(setWebDetails(themeData));
    updateThemeColors(themeData);
    return themeData;
  } catch (error) {
    console.error('Failed to initialize theme:', error);
    return error;
  }
}