import { NextRequest, NextResponse } from "next/server";

import { API } from "../api";

import type { ApiError } from "../api";

// GET /api/notes
export async function GET(request: NextRequest) {
  try {
    const categoryId = request.nextUrl.searchParams.get("categoryId");

    const { data } = await API.get("/notes", {
      params: {
        categoryId,
      },
    });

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

// POST /api/notes
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { data } = await API.post("/notes", body, {
      headers: {
        "Content-Type": "application/json",
      },
    });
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
