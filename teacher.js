export class Teacher {
    #name;
    #experience;
    #isActive;

    constructor(name = "", experience = 0, isActive = true) {
        this.#name = name;
        this.#experience = experience;
        this.#isActive = isActive;
    }

    get name() {
        return this.#name;
    }

    get experience() {
        return this.#experience;
    }

    get isActive() {
        return this.#isActive;
    }

    set name(value) {
        if (typeof value === 'string' && value.length > 0) {
            this.#name = value;
        } else {
            console.error('Имя должно быть непустой строкой');
        }
    }

    set experience(value) {
        if (typeof value === 'number' && value >= 0) {
            this.#experience = value;
        } else {
            console.error('Опыт должен быть неотрицательным числом');
        }
    }

    set isActive(value) {
        if (typeof value === 'boolean') {
            this.#isActive = value;
        } else {
            console.error('isActive должен быть булевым значением');
        }
    }

    show() {
        console.log('Информация о преподавателе:');
        console.log(`Имя: ${this.#name}`);
        console.log(`Опыт: ${this.#experience} лет`);
        console.log(`Активный: ${this.#isActive}`);
        console.log('---');
    }

    delete() {
        this.#name = null;
        this.#experience = null;
        this.#isActive = null;
        console.log('Преподаватель удален');
    }

    copy() {
        return this;
    }

    #increaseExperience() {
        this.#experience += 1;
        console.log('Опыт преподавателя увеличен на 1 год');
    }

    addExperience() {
        this.#increaseExperience();
    }

    static clone(original) {
        if (original instanceof Teacher) {
            return new Teacher(original.name, original.experience, original.isActive);
        }
        return new Teacher();
    }
}