"use client";

import { useEffect, useState } from "react";

type QueueItem = {
  id: string;
  status: string;
  message: string;
};

type ActivityItem = {
  id: string;
  type: string;
  amount: number;
  description?: string;
};

export default function Home() {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const [actRes, queueRes] = await Promise.all([
          fetch("http://localhost:8080/dashboard/activities"),
          fetch("http://localhost:8080/dashboard/queue"),
        ]);

        const actData = await actRes.json();
        const queueData = await queueRes.json();

        if (!isMounted) return;

        setActivities(actData);
        setQueue(queueData);
        setLoading(false);
      } catch (err) {
        console.error("Dashboard error:", err);
      }
    };

    loadData();

    const interval = setInterval(() => {
      loadData();
    }, 3000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>🚀 GTA Economy Dashboard</h1>

      <h2>📦 Queue</h2>
      {queue.map((q) => (
        <div key={q.id}>
          {q.status} - {q.message}
        </div>
      ))}

      <h2>⚡ Activities</h2>
      {activities.map((a) => (
        <div key={a.id}>
          {a.type} - {a.amount} - {a.description}
        </div>
      ))}
    </div>
  );
}