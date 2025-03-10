"use client"

import { useEffect } from "react";
import { columns } from "./columns"
import { DataTable } from "./data-table";
import { useUserStore } from "@/store/userStore";

export default function Home() {
  const { users, setUsers } = useUserStore();

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`);
      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching users:", error);
      return [];
    }
  };

  useEffect(() => {
    const getUsers = async () => {
      const currUserData = await fetchUsers();
      setUsers(currUserData);
    };

    getUsers();
  }, []);

  return (
    <div className="container max-w-7xl mx-auto py-10 px-6">
      <div className="flex">
        <h1 className="font-bold text-2xl text-slate-500">ITHOUZ Submission</h1>
      </div>
      <DataTable columns={columns} data={users} />
    </div>
  );
}
