"use client";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Owner, Pagination } from "../type";


async function getLeaderboard(page: number): Promise<{ items: Owner[]; pagination: Pagination }> {
  const res = await fetch(`/api/leaderboard?page=${page}`);
  if (!res.ok) throw new Error("Failed to fetch leaderboard");
  return res.json();
}

export default function LeaderboardPage() {
  const [page, setPage] = useState(1);

  const { data, isFetching, isLoading, isError, error } = useQuery({ queryKey: ['leaderboard', page], queryFn: () => getLeaderboard(page), placeholderData: keepPreviousData, })


  if (isError) {
    return <div>Error: {(error as Error).message}</div>;
  }

  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "1rem" }}>
      <h1>Leaderboard</h1>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ borderBottom: "1px solid #ccc", textAlign: "left", padding: "0.5rem" }}>Rank</th>
                <th style={{ borderBottom: "1px solid #ccc", textAlign: "left", padding: "0.5rem" }}>Address</th>
                <th style={{ borderBottom: "1px solid #ccc", textAlign: "right", padding: "0.5rem" }}>Balance</th>
              </tr>
            </thead>
            <tbody>
              {data?.items.map((holder, index) => (
                <tr key={holder.address} style={{ backgroundColor: index % 2 === 0 ? "#f9f9f9" : "transparent" }}>
                  <td style={{ padding: "0.5rem" }}>
                    {((data.pagination.page - 1) * 100) + index + 1}
                  </td>
                  <td style={{ padding: "0.5rem" }}>{holder.address}</td>
                  <td style={{ padding: "0.5rem", textAlign: "right" }}>{holder.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: "1rem", textAlign: "center" }}>
            {page > 1 && !isLoading && (
              <button onClick={() => setPage((old) => Math.max(old - 1, 1))}
              >Previous Page</button>
            )}
            {data?.pagination.hasMore && !isLoading && (
              <button onClick={() => setPage((old) => Math.max(old + 1, 1))}
              >Next Page</button>
            )}

            {isFetching && <span> Loading...</span>}
           
          </div>

        </>
      )}
    </div>
  );

}
