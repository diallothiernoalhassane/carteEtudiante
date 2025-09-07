// src/components/StudentVerification.tsx
import { useState } from "react";
import StudentCard from "./StudentCard";
import type { Student } from "../types";
import { Search } from "lucide-react";

export default function StudentVerification() {
  const [ine, setIne] = useState("");
  const [student, setStudent] = useState<Student | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  const handleVerify = async () => {
    if (!ine || ine.length < 14) {
      setMessage("🔍 Veuillez fournir un INE valide !");
      setStatus("error");
      return;
    }

    try {
      setStatus("loading");
      setMessage("⌛ Chargement...");

      const response = await fetch(
        `https://api.parcoursupguinee.org/api/Student/GetStudentCardInfo/${ine}`
      );

      if (!response.ok) throw new Error("Erreur réseau");

      const data: Student = await response.json();

      if (!data || !data.identifiantNationalEleve) {
        setMessage("❌ Carte invalide");
        setStatus("error");
        return;
      }

      setStudent(data);
      setMessage("✅ Carte valide");
      setStatus("success");
    } catch {
      setMessage("❌ Carte invalide");
      setStatus("error");
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Input avec loupe à droite */}
      <div className="flex items-center border rounded-md w-80 overflow-hidden">
        <input
          type="text"
          placeholder="Entrez votre INE"
          value={ine}
          onChange={(e) => setIne(e.target.value)}
          className="w-full p-2 outline-none"
        />
        <button
          onClick={handleVerify}
          className="p-2 bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
        >
          <Search className="text-gray-600" size={20} />
        </button>
      </div>

      <p>{message}</p>

      {status === "success" && student && <StudentCard student={student} />}
    </div>
  );
}
