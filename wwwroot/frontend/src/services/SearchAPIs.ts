import { apiFetch, API_BASE_URL } from "./api";
import type { SerchElement } from "../types/SearchTypes";
import type { ResultElement } from "../types/SearchTypes";
export async function GetSearch(
  request:{serachCombin: SerchElement; }, signal?: AbortSignal
): Promise<ResultElement[]> {
  const response = await apiFetch(
    `${API_BASE_URL}/api/Search`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
      signal,
    }
  );
  if (response.status === 400) {
    throw new Error("No Data Available.");
  }
  if (!response.ok) {
    throw new Error("Failed to Load Data.");
  }
  const data = await response.json();
return data as ResultElement[];
}

export async function CancelAppointment(ref: string, signal?: AbortSignal): Promise<number> {
  const response = await apiFetch(
    `${API_BASE_URL}/api/bookings/${ref}/cancel`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },     
      signal,
    }
  );
  return response.status;
}


