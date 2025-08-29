const { Character, Bowman, Swordsman, Magician, Daemon, Undead, Zombie } = require('../../index'); 

describe('Testing Character and its subclasses', () => {
    describe('Base class Character', () => {
        it('should create a character with correct attributes', () => {
            const character = new Character('John', 'Bowman');
            expect(character.name).toBe('John');
            expect(character.type).toBe('Bowman');
            expect(character.health).toBe(100);
            expect(character.level).toBe(1);
            
        });

        it('should throw an error for invalid name length', () => {
            expect(() => new Character('', 'Bowman')).toThrow();
            expect(() => new Character('a', 'Bowman')).toThrow(); // Меньше минимального количества символов
            expect(() => new Character('verylongname', 'Bowman')).toThrow(); // Больше максимального количества символов
        });

        it('should throw an error for invalid type', () => {
            expect(() => new Character('Alice', 'InvalidType')).toThrow();
        });
    });

    describe('Subclasses', () => {
        it('should correctly inherit from base class', () => {
            const bowman = new Bowman('Legolas');
            expect(bowman.type).toBe('Bowman');
            expect(bowman.attack).toBe(25);
            expect(bowman.defence).toBe(25);

            const swordsman = new Swordsman('Aragorn');
            expect(swordsman.type).toBe('Swordsman');
            expect(swordsman.attack).toBe(40);
            expect(swordsman.defence).toBe(10);

            const magician = new Magician('Merlin');
            expect(magician.type).toBe('Magician');
            expect(magician.attack).toBe(10);
            expect(magician.defence).toBe(40);

            const daemon = new Daemon('Balrog');
            expect(daemon.type).toBe('Daemon');
            expect(daemon.attack).toBe(10);
            expect(daemon.defence).toBe(40);

            const undead = new Undead('Vampire');
            expect(undead.type).toBe('Undead');
            expect(undead.attack).toBe(25);
            expect(undead.defence).toBe(25);

            const zombie = new Zombie('Walker');
            expect(zombie.type).toBe('Zombie');
            expect(zombie.attack).toBe(40);
            expect(zombie.defence).toBe(10);
        });
    });
});