import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { parseCookie } from "cookie";

import { API } from "../../api";

import type { ApiError } from "../../api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { data, headers } = await API.post("/auth/register", body, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    const cookieStore = await cookies();

    const setCookie = headers["set-cookie"];

    if (setCookie !== undefined) {
      const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];

      for (const cookieString of cookieArray) {
        console.log(cookieString);

        const parsed = parseCookie(cookieString);

        console.log(parsed);

        const options = {
          expires: parsed.Expires ? new Date(parsed.Expires) : undefined,
          path: parsed.Path,
          maxAge: parsed["Max-Age"] ? Number(parsed["Max-Age"]) : undefined,
        };

        if (parsed.accessToken !== undefined) {
          cookieStore.set("accessToken", parsed.accessToken, options);
        }

        if (parsed.refreshToken !== undefined) {
          cookieStore.set("refreshToken", parsed.refreshToken, options);
        }

        console.log(options);
      }
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          (error as ApiError).response?.data.error ??
          (error as ApiError).message,
      },
      {
        status: (error as ApiError).status ?? 500,
      },
    );
  }
}
