import type { Student } from "../types";

type Props = {
  student: Student;
};

export default function StudentCard({ student }: Props) {
  // On calcule la date de fin de validité
  const validityDate = `31/12/${student.endYear}`;

  return (
    <div className="p-4 border rounded-xl shadow-md bg-white w-96">
      <h2 className="text-xl font-bold mb-2">{student.fullName}</h2>
      <p><strong>INE :</strong> {student.identifiantNationalEleve}</p>
      <p><strong>Programme :</strong> {student.programme}</p>
      <p><strong>Institution :</strong> {student.institution}</p>
      <p><strong>Niveau :</strong> {student.niveau}</p>
      <p><strong>Année universitaire :</strong> {student.anneeUniversitaire}</p>

      <div className="mt-4">
        {student.isValid ? (
          <p className="text-green-600 text-lg font-semibold">
            ✅ Carte valide
          </p>
        ) : (
          <p className="text-red-600 text-lg font-semibold">
            ❌ Carte invalide
          </p>
        )}
        {/* On affiche la date de validité juste après le statut */}
        <p className="text-gray-700">
          Validité: {validityDate}
        </p>
      </div>
    </div>
  );
}
