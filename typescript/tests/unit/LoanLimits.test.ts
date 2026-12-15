import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { LibraryManager } from '../../src/LibraryManager.js';
import { TestData } from '../TestData.js';

// Étape 4 · Le nombre maximum d'emprunts selon le type d'utilisateur.
describe("LibraryManager · limites d'emprunt", () => {
  const manager = new LibraryManager();

  beforeEach(() => {
    // La « base de données » est partagée par tous les tests (tableaux statiques) :
    // on la remet dans son état de départ avant chaque test.
    DatabaseHelper.reset();
  });

  it('un étudiant peut emprunter 3 livres', () => {
    // Arrange : Alice est étudiante ; on ajoute 3 livres à la bibliothèque
    TestData.addBook('111');
    TestData.addBook('222');
    TestData.addBook('333');

    // Act
    manager.createLoan('111', 'Alice');
    manager.createLoan('222', 'Alice');
    manager.createLoan('333', 'Alice');

    // Assert
    expect(manager.listLoansFor('Alice')).toHaveLength(3);
  });

  it('un étudiant ne peut pas emprunter un 4e livre', () => {
    // Arrange : Alice est étudiante, elle a déjà 3 emprunts
    TestData.addBook('111');
    TestData.addBook('222');
    TestData.addBook('333');
    TestData.addBook('444');
    manager.createLoan('111', 'Alice');
    manager.createLoan('222', 'Alice');
    manager.createLoan('333', 'Alice');

    // Act + Assert : le 4e emprunt est refusé
    expect(() => manager.createLoan('444', 'Alice'))
        .toThrow('Students max 3 loans');

    // Assert : rien n'a été ajouté
    expect(manager.listLoansFor('Alice')).toHaveLength(3);
  });

  it('un enseignant peut emprunter 5 livres', () => {
    // Arrange : Bob est enseignant ; on ajoute 5 livres à la bibliothèque
    TestData.addBook('111');
    TestData.addBook('222');
    TestData.addBook('333');
    TestData.addBook('444');
    TestData.addBook('555');

    // Act
    manager.createLoan('111', 'Bob');
    manager.createLoan('222', 'Bob');
    manager.createLoan('333', 'Bob');
    manager.createLoan('444', 'Bob');
    manager.createLoan('555', 'Bob');

    // Assert
    expect(manager.listLoansFor('Bob')).toHaveLength(5);
  });

  it('un enseignant ne peut pas emprunter un 6e livre', () => {
    // Arrange : Bob est enseignant ; on ajoute 6 livres à la bibliothèque
    TestData.addBook('111');
    TestData.addBook('222');
    TestData.addBook('333');
    TestData.addBook('444');
    TestData.addBook('555');
    TestData.addBook('666');

    // Act
    manager.createLoan('111', 'Bob');
    manager.createLoan('222', 'Bob');
    manager.createLoan('333', 'Bob');
    manager.createLoan('444', 'Bob');
    manager.createLoan('555', 'Bob');

    expect(() => manager.createLoan('666', 'Bob'))
        .toThrow('Teachers max 5 loans');
    expect(manager.listLoansFor('Bob')).toHaveLength(5);
  });

  it('un invité ne peut emprunter qu\'un seul livre', () => {
    // Arrange : on ajoute 2 livres à la bibliothèque et un utilisateur invité
    TestData.addBook('111');
    TestData.addBook('222');
    const guest = TestData.addUser('Charlie', 'GUEST');

    // Act
    manager.createLoan('111', 'Charlie');

    // Assert
    expect(manager.listLoansFor('Charlie')).toHaveLength(1);
    expect(() => manager.createLoan('222', 'Charlie')).toThrow('Guests max 1 loan');
  });

  it('un bibliothécaire ne peut pas emprunter un 11e livre', () => {
    // Arrange : on ajoute 11 livres à la bibliothèque et un utilisateur bibliothécaire
    TestData.addBook('111');
    TestData.addBook('222');
    TestData.addBook('333');
    TestData.addBook('444');
    TestData.addBook('555');
    TestData.addBook('666');
    TestData.addBook('777');
    TestData.addBook('888');
    TestData.addBook('999');
    TestData.addBook('1010');
    TestData.addBook('1111');
    const librarian = TestData.addUser('Diana', 'LIBRARIAN');

    // Act
    manager.createLoan('111', 'Diana');
    manager.createLoan('222', 'Diana');
    manager.createLoan('333', 'Diana');
    manager.createLoan('444', 'Diana');
    manager.createLoan('555', 'Diana');
    manager.createLoan('666', 'Diana');
    manager.createLoan('777', 'Diana');
    manager.createLoan('888', 'Diana');
    manager.createLoan('999', 'Diana');
    manager.createLoan('1010', 'Diana');

    // Assert
    expect(manager.listLoansFor('Diana')).toHaveLength(10);
    expect(() => manager.createLoan('1111', 'Diana')).toThrow('Librarians max 10 loans');
  });

  it('un emprunt refusé laisse le livre disponible', () => {
    // Arrange : Alice est étudiante, elle a déjà 3 emprunts
    TestData.addBook('111');
    TestData.addBook('222');
    TestData.addBook('333');
    TestData.addBook('444');
    manager.createLoan('111', 'Alice');
    manager.createLoan('222', 'Alice');
    manager.createLoan('333', 'Alice');

    // Act : le 4e emprunt est refusé
    expect(() => manager.createLoan('444', 'Alice')).toThrow();

    // Assert : le livre n'a pas été marqué comme emprunté
    const book = manager.findBook('444');
    expect(book).toBeDefined();
    expect(book!.isBorrowed).toBe(false);
  });
});
