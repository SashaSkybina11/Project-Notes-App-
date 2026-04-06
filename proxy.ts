import { NextRequest, NextResponse } from "next/server";
import { parse } from "cookie";

import { checkSession } from "./lib/api/serverApi";

const privateRoutes = ["/profile", "/notes"];
const publicRoutes = ["/sign-in", "/sign-up"];

const matchesRoute = (pathname: string, routes: string[]) => {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
};

const getCookieOptions = (
  cookieStr: string,
  parsed: Record<string, string | undefined>,
) => {
  const rawSameSite = parsed.SameSite?.toLowerCase();
  const sameSite: "lax" | "strict" | "none" | undefined =
    rawSameSite === "lax" ||
    rawSameSite === "strict" ||
    rawSameSite === "none"
      ? rawSameSite
      : undefined;

  return {
    expires: parsed.Expires ? new Date(parsed.Expires) : undefined,
    path: parsed.Path ?? "/",
    maxAge: parsed["Max-Age"] ? Number(parsed["Max-Age"]) : undefined,
    httpOnly: /(?:^|;\s*)HttpOnly(?:;|$)/i.test(cookieStr),
    secure: /(?:^|;\s*)Secure(?:;|$)/i.test(cookieStr),
    sameSite,
  };
};

const applyCookiesToRequest = (
  request: NextRequest,
  setCookie: string | string[],
) => {
  const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];

  for (const cookieStr of cookieArray) {
    const parsed = parse(cookieStr);

    if (parsed.accessToken) {
      request.cookies.set("accessToken", parsed.accessToken);
    }

    if (parsed.refreshToken) {
      request.cookies.set("refreshToken", parsed.refreshToken);
    }
  }
};

const applyCookiesToResponse = (
  response: NextResponse,
  setCookie: string | string[],
) => {
  const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];

  for (const cookieStr of cookieArray) {
    const parsed = parse(cookieStr);
    const options = getCookieOptions(cookieStr, parsed);

    if (parsed.accessToken) {
      response.cookies.set({
        name: "accessToken",
        value: parsed.accessToken,
        ...options,
      });
    }

    if (parsed.refreshToken) {
      response.cookies.set({
        name: "refreshToken",
        value: parsed.refreshToken,
        ...options,
      });
    }
  }
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  const isPublicRoute = matchesRoute(pathname, publicRoutes);
  const isPrivateRoute = matchesRoute(pathname, privateRoutes);

  if (!accessToken) {
    if (refreshToken) {
      try {
        const data = await checkSession();
        const setCookie = data.headers["set-cookie"];

        if (setCookie) {
          applyCookiesToRequest(request, setCookie);

          const response = isPublicRoute
            ? NextResponse.redirect(new URL("/profile", request.url))
            : NextResponse.next({
                request: {
                  headers: new Headers(request.headers),
                },
              });

          applyCookiesToResponse(response, setCookie);

          if (isPublicRoute || isPrivateRoute) {
            return response;
          }

          return response;
        }
      } catch {
        if (isPrivateRoute) {
          return NextResponse.redirect(new URL("/sign-in", request.url));
        }
      }
    }

    if (isPublicRoute) {
      return NextResponse.next();
    }

    if (isPrivateRoute) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    return NextResponse.next();
  }

  if (isPublicRoute) {
    return NextResponse.redirect(new URL("/profile", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/profile/:path*", "/notes/:path*", "/sign-in", "/sign-up"],
};
