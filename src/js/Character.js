// src/Character.js
class Character {
    constructor(name, type) {
        if (!this.validateName(name)) throw new Error("Имя должно содержать от 2 до 10 символов");
        if (!this.isValidType(type)) throw new Error(`Тип ${type} недопустим`);
        
        this.name = name;
        this.type = type;
        this.health = 100;
        this.level = 1;
    }
    
    validateName(name) {
        return typeof name === 'string' && name.length >= 2 && name.length <= 10;
    }
    
    isValidType(type) {
        const validTypes = ['Bowman', 'Swordsman', 'Magician', 'Daemon', 'Undead', 'Zombie'];
        return validTypes.includes(type);
    }
}

module.exports = Character;