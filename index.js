import { SeniorTeacher } from './senior-teacher.js';

const teachers = [
    new SeniorTeacher("Иван Петров", 15, true, "Компьютерные науки"),
    new SeniorTeacher("Мария Сидорова", 8, true, "Иностранные языки")
];

console.log("Демонстрация работы класса SeniorTeacher:");
teachers.forEach(teacher => {
    teacher.show();
});

console.log("Демонстрация геттеров и сеттеров:");
const firstTeacher = teachers[0];
console.log(`Имя первого преподавателя: ${firstTeacher.name}`);
firstTeacher.name = "Иван Петрович";
console.log(`Обновленное имя: ${firstTeacher.name}`);

console.log(`Специализация: ${firstTeacher.specialization}`);
firstTeacher.specialization = "Программирование и алгоритмы";
console.log(`Новая специализация: ${firstTeacher.specialization}`);

console.log("\nДемонстрация метода copy:");
const copiedTeacher = firstTeacher.copy();
copiedTeacher.show();

console.log("Демонстрация статичного метода clone:");
const clonedTeacher = SeniorTeacher.clone(firstTeacher);
clonedTeacher.show();

console.log(`copiedTeacher === firstTeacher: ${copiedTeacher === firstTeacher}`);
console.log(`clonedTeacher === firstTeacher: ${clonedTeacher === firstTeacher}`);

console.log("\nДемонстрация увеличения опыта:");
console.log(`Опыт до: ${firstTeacher.experience} лет`);
firstTeacher.addExperience();
console.log(`Опыт после: ${firstTeacher.experience} лет`);

console.log("\nДемонстрация нового метода:");
firstTeacher.mentorJuniorTeachers();

console.log("\nДемонстрация метода delete:");
const tempTeacher = new SeniorTeacher("Временный преподаватель", 5, true, "Тестирование");
tempTeacher.show();
tempTeacher.delete();