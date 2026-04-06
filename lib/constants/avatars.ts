export const DEFAULT_AVATAR = "/default-avatar.png";
export const AVATAR_COOKIE_NAME = "selectedAvatar";

export const avatarOptions = [
  "/avatar-1.png",
  "/avatar-2.png",
  "/avatar-3.png",
  "/avatar-4.png",
  "/avatar-5.png",
  "/avatar-6.png",
  "/avatar-7.png",
  "/avatar-8.png",
  "/avatar-9.png",
];

const validAvatarOptions = new Set([DEFAULT_AVATAR, ...avatarOptions]);

export const getAvatarSrc = (avatar?: string | null) => {
  if (!avatar || !validAvatarOptions.has(avatar)) {
    return DEFAULT_AVATAR;
  }

  return avatar;
};

export const setAvatarCookie = (avatar?: string | null) => {
  if (typeof document === "undefined") return;

  const normalizedAvatar = getAvatarSrc(avatar);
  document.cookie = `${AVATAR_COOKIE_NAME}=${encodeURIComponent(normalizedAvatar)}; path=/; max-age=31536000; SameSite=Lax`;
};

export const getAvatarFromDocument = () => {
  if (typeof document === "undefined") return undefined;

  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${AVATAR_COOKIE_NAME}=`));

  if (!cookie) return undefined;

  const value = cookie.split("=")[1];
  return value ? decodeURIComponent(value) : undefined;
};

export const clearAvatarCookie = () => {
  if (typeof document === "undefined") return;

  document.cookie = `${AVATAR_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
};
