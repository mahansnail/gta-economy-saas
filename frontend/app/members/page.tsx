"use client";

import { useState } from "react";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import MemberCard from "../../components/members/MemberCard";


export default function MembersPage() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <main
      style={{
        padding: "40px",
        background: "#111827",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1>👥 Members</h1>

    <Button
     text="+ Add Member"
     onClick={() => setIsOpen(true)}
    />

      <br />

      <MemberCard
        name="Mahan"
        rank="Leader"
      />

      <MemberCard
        name="Ali"
        rank="Member"
      />

      <MemberCard
        name="Reza"
        rank="Member"
    
      />

      {isOpen && (
  <Modal
    title="Add Member"
    onClose={() => setIsOpen(false)}
  />
)}
    </main>
  );
}