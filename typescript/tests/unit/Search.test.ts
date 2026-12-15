import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { LibraryManager } from '../../src/LibraryManager.js';

// Étape 2 · Rechercher un livre ou un utilisateur.
describe('LibraryManager · recherche', () => {
  const manager = new LibraryManager();

  beforeEach(() => {
    // La « base de données » est partagée par tous les tests (tableaux statiques) :
    // on la remet dans son état de départ avant chaque test.
    DatabaseHelper.reset();
  });

  it('trouve un livre grâce à son ISBN', () => {
    // Arrange : au démarrage, « Clean Code » (ISBN 123-456) est dans la bibliothèque

    // Act
    const book = manager.findBook('123-456');

    // Assert
    expect(book).not.toBeNull();
    expect(book?.title).toBe('Clean Code');
  });

  it('ne trouve aucun livre pour un ISBN inconnu', () => {
    // Arrange : au démarrage, « Clean Code » (ISBN 123-456) est dans la bibliothèque

    // Act
    const book = manager.findBook('999-999');

    // Assert
    expect(book).toBeNull();
  });

  it('trouve un utilisateur grâce à son nom', () => {
    // Arrange : au démarrage, « Alice » est dans la bibliothèque

    // Act
    const user = manager.findUser('Alice');

    // Assert
    expect(user).not.toBeNull();
    expect(user?.name).toBe('Alice');
  });

  it('ne trouve aucun utilisateur pour un nom inconnu', () => {
    // Arrange : au démarrage, « Alice » est dans la bibliothèque

    // Act
    const user = manager.findUser('Ninja');

    // Assert
    expect(user).toBeNull();
  })

  it('trouve un livre ajouté par le test', () => {
    // Arrange : on ajoute un livre dans la bibliothèque
    const newBook = { isbn: '789-012', title: 'The Pragmatic Programmer', author: 'Alice', isBorrowed: false, borrow: () => {} };
    DatabaseHelper.books.push(newBook);

    // Act
    const book = manager.findBook('789-012');

    // Assert
    expect(book).not.toBeNull();
    expect(book?.title).toBe('The Pragmatic Programmer');
  });
});
