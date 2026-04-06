"use client";

type NestedErrorResponse = {
  message?: string;
  error?: string;
};

type ToastApiError = {
  message?: string;
  response?: {
    data?: {
      error?: string;
      response?: NestedErrorResponse;
    };
  };
};

const TOAST_OPTIONS = {
  position: "topCenter" as const,
  timeout: 3500,
  closeOnClick: true,
  pauseOnHover: true,
  displayMode: 0,
  progressBar: false,
  maxWidth: 420,
};

let iziToastPromise: Promise<typeof import("izitoast").default> | null = null;

async function getIziToast() {
  if (!iziToastPromise) {
    iziToastPromise = import("izitoast").then((module) => module.default);
  }

  return iziToastPromise;
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Oops... some error",
) {
  const apiError = error as ToastApiError | undefined;
  const nestedResponse = apiError?.response?.data?.response;

  if (typeof nestedResponse?.message === "string" && nestedResponse.message) {
    return nestedResponse.message;
  }

  if (typeof nestedResponse?.error === "string" && nestedResponse.error) {
    return nestedResponse.error;
  }

  const responseError = apiError?.response?.data?.error;
  if (
    typeof responseError === "string" &&
    responseError &&
    !responseError.startsWith("Request failed with status code")
  ) {
    return responseError;
  }

  if (
    typeof apiError?.message === "string" &&
    apiError.message &&
    !apiError.message.startsWith("Request failed with status code")
  ) {
    return apiError.message;
  }

  return fallback;
}

export async function showErrorToast(message: string, title = "Error") {
  const iziToast = await getIziToast();

  iziToast.error({
    ...TOAST_OPTIONS,
    title,
    message,
  });
}
