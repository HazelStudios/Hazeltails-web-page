export const GAME_REPO_URL = 'https://github.com/HazelStudios/Hazeltails';
const LATEST_DOWNLOAD_URL = `${GAME_REPO_URL}/releases/latest/download`;
export const DOWNLOAD_URLS = {
  Windows: `${LATEST_DOWNLOAD_URL}/HazeltailsSetup.exe`,
  Linux: `${LATEST_DOWNLOAD_URL}/Hazeltails-x86_64.AppImage`,
  macOS: `${LATEST_DOWNLOAD_URL}/Hazeltails.dmg`,
};
export const LATEST_RELEASE_API_URL = 'https://api.github.com/repos/HazelStudios/Hazeltails/releases/latest';
export const CODE_LICENSE_URL = `${GAME_REPO_URL}/blob/main/LICENSE`;
export const ART_LICENSE_URL = `${GAME_REPO_URL}/blob/main/LICENSE-ASSETS`;
