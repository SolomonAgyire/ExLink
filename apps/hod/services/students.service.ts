import type { Student } from "@/lib/types"

export async function getStudents(): Promise<Student[]> {
  return [
    { id: "1", indexNumber: "557878", name: "Kwame Asante", email: "k.asante@student.umat.edu.gh", level: "300", gpa: "3.45", clearanceStatus: "pending", placementStatus: "none" },
    { id: "2", indexNumber: "558901", name: "Ama Mensah", email: "a.mensah@student.umat.edu.gh", level: "300", gpa: "3.82", clearanceStatus: "cleared", placementStatus: "placed" },
    { id: "3", indexNumber: "556234", name: "Kofi Owusu", email: "k.owusu@student.umat.edu.gh", level: "400", gpa: "2.34", clearanceStatus: "not_requested", placementStatus: "none" },
    { id: "4", indexNumber: "557123", name: "Abena Boateng", email: "a.boateng@student.umat.edu.gh", level: "300", gpa: "3.12", clearanceStatus: "cleared", placementStatus: "applied" },
    { id: "5", indexNumber: "555678", name: "Yaw Adjei", email: "y.adjei@student.umat.edu.gh", level: "400", gpa: "2.89", clearanceStatus: "cleared", placementStatus: "placed" },
    { id: "6", indexNumber: "558456", name: "Akosua Darko", email: "a.darko@student.umat.edu.gh", level: "300", gpa: "3.67", clearanceStatus: "pending", placementStatus: "none" },
    { id: "7", indexNumber: "551234", name: "Nana Agyeman", email: "n.agyeman@student.umat.edu.gh", level: "100", gpa: "3.20", clearanceStatus: "not_requested", placementStatus: "none" },
    { id: "8", indexNumber: "552345", name: "Efua Osei", email: "e.osei@student.umat.edu.gh", level: "200", gpa: "2.95", clearanceStatus: "not_requested", placementStatus: "none" },
    { id: "9", indexNumber: "553456", name: "Kojo Appiah", email: "k.appiah@student.umat.edu.gh", level: "200", gpa: "3.55", clearanceStatus: "pending", placementStatus: "none" },
    { id: "10", indexNumber: "554567", name: "Adwoa Tawiah", email: "a.tawiah@student.umat.edu.gh", level: "100", gpa: "2.78", clearanceStatus: "not_requested", placementStatus: "none" },
  ]
}
