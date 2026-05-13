"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Card from "@/components/Card";
import UserCard from "@/components/UserCard";

export default function Home() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });

  }, []);

  if (loading) {
    return (
      <h1 className="p-10 text-2xl">
        Loading...
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <Card title="Users" value="1200" />
            <Card title="Orders" value="320" />
            <Card title="Revenue" value="$12K" />

          </div>

          <div className="mt-10">

            <div className="flex justify-between items-center mb-4">

              <h1 className="text-2xl font-bold">
                Users
              </h1>

            </div>

            <input
              type="text"
              placeholder="Search user..."
              className="w-full p-3 rounded border mb-6"
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {users
                .filter((user) =>
                  user.name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((user) => (

                  <UserCard
                    key={user.id}
                    name={user.name}
                    email={user.email}
                  />

                ))}

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}