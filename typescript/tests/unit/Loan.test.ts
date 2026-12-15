import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { LibraryManager } from '../../src/LibraryManager.js';

// Étape 3 · Emprunter un livre avec createLoan.
describe('LibraryManager · emprunter un livre', () => {
  const manager = new LibraryManager();

  beforeEach(() => {
    // La « base de données » est partagée par tous les tests (tableaux statiques) :
    // on la remet dans son état de départ avant chaque test.
    DatabaseHelper.reset();
  });

  it('un étudiant emprunte un livre disponible', () => {
    // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible

    // Act
    const loan = manager.createLoan('123-456', 'Alice');

    // Assert
    expect(loan).not.toBeNull();
    expect(loan?.book.isbn).toBe('123-456');
    expect(loan?.user.name).toBe('Alice');
  });

  it('le livre emprunté n\'est plus disponible', () => {
    // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible

    // Act
    const loan = manager.createLoan('123-456', 'Alice');

    // Assert
    expect(loan).not.toBeNull();
    const book = manager.findBook('123-456');
    expect(book?.isBorrowed).toBe(true);
  });

  it('l\'emprunt apparaît dans la liste des emprunts de l\'utilisateur', () => {
    // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible

    // Act
    const loan = manager.createLoan('123-456', 'Alice');

    // Assert
    expect(loan).not.toBeNull();
    const user = manager.findUser('Alice');
    expect(user).toBeDefined();
    expect(user!.loans).toContainEqual(loan);
  });

  it('la date de retour est dans 14 jours', () => {
    // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible

    // Act
    const loan = manager.createLoan('123-456', 'Alice');

    // Assert
    expect(loan).not.toBeNull();
    const expectedReturnDate = new Date();
    expectedReturnDate.setDate(expectedReturnDate.getDate() + 14);
    expect(loan?.dueDate.toDateString()).toBe(expectedReturnDate.toDateString());
  });

  it('refuse d\'emprunter un livre inconnu', () => {
    // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible

    // Act & Assert
    expect(() => manager.createLoan('999-999', 'Alice')).toBeUndefined;
  });

  it('refuse un emprunt pour un utilisateur inconnu', () => {
    // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible

    // Act & Assert
    expect(() => manager.createLoan('123-456', 'Ninja')).toBeUndefined;
  });

  it('refuse d\'emprunter un livre déjà emprunté', () => {
    // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible
    manager.createLoan('123-456', 'Alice');

    // Act & Assert
    expect(() => manager.createLoan('123-456', 'Bob')).toBeUndefined;
  });

  it('refuse de prêter un livre numérique', () => {
    // Arrange : au démarrage, Alice est étudiante et « Effective Java » (999-888) est un livre numérique

    // Act & Assert
    expect(() => manager.createLoan('999-888', 'Alice')).toThrowError('Cannot borrow EBooks!');
  });
});
