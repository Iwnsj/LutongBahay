// Centralized download & release configuration for Lutong Bahay.
// To switch from the bundled local APK to a GitHub Releases download link later,
// replace the value of APK_DOWNLOAD_URL below (or set GITHUB_RELEASE_URL and point APK_DOWNLOAD_URL to it).

export const GITHUB_RELEASE_URL = '';

// Swap this single line to GITHUB_RELEASE_URL (or your direct GitHub Releases .apk URL) when ready:
export const APK_DOWNLOAD_URL = GITHUB_RELEASE_URL || './resources/app-release.apk';

export const APK_FILENAME = 'LutongBahay.apk';
export const APP_VERSION = 'v1.0.0';
export const APK_SIZE_LABEL = '5.3 MB';
