import { NextResponse } from "next/server";

import { API } from "../api";

import type { ApiError } from "../api";

// GET /api/categories
export async function GET() {
  try {
    const { data } = await API.get("/categories");

    return NextResponse.json(data);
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
