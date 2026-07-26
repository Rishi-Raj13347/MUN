import { NextResponse } from "next/server";

export const revalidate = 60; // Cache for 60 seconds at the edge if possible

export async function GET() {
  // Return mock data instead of using Supabase
  const matrix = [
    {
      id: "1",
      country_name: "United States",
      status: "available",
      committee: { id: "c1", code: "UNGA", name: "General Assembly" }
    },
    {
      id: "2",
      country_name: "China",
      status: "allotted",
      committee: { id: "c1", code: "UNGA", name: "General Assembly" }
    },
    {
      id: "3",
      country_name: "India",
      status: "pending",
      committee: { id: "c2", code: "UNSC", name: "Security Council" }
    },
    {
      id: "4",
      country_name: "Russia",
      status: "available",
      committee: { id: "c2", code: "UNSC", name: "Security Council" }
    }
  ];

  return NextResponse.json({ data: matrix });
}
// Force Next.js to recompile
