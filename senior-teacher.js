import { Teacher } from './teacher.js';

export class SeniorTeacher extends Teacher {
    #specialization;

    constructor(name = "", experience = 0, isActive = true, specialization = "") {
        super(name, experience, isActive);
        this.#specialization = specialization;
    }

    get specialization() {
        return this.#specialization;
    }

    set specialization(value) {
        if (typeof value === 'string') {
            this.#specialization = value;
        } else {
            console.error('Специализация должна быть строкой');
        }
    }

    show() {
        console.log('Информация о старшем преподавателе:');
        console.log(`Имя: ${this.name}`);
        console.log(`Опыт: ${this.experience} лет`);
        console.log(`Активный: ${this.isActive}`);
        console.log(`Специализация: ${this.#specialization}`);
        console.log('---');
    }

    delete() {
        this.name = null;
        this.experience = null;
        this.isActive = null;
        this.#specialization = null;
        console.log('Старший преподаватель удален');
    }

    copy() {
        return new SeniorTeacher(this.name, this.experience, this.isActive, this.#specialization);
    }

    static clone(original) {
        if (original instanceof SeniorTeacher) {
            return new SeniorTeacher(
                original.name,
                original.experience,
                original.isActive,
                original.specialization
            );
        }
        return new SeniorTeacher();
    }

    mentorJuniorTeachers() {
        console.log(`${this.name} проводит менторство для младших преподавателей`);
    }
}