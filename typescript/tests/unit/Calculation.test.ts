import { describe, expect, it } from 'vitest';
import { LibraryManager } from '../../src/LibraryManager.js';

// Étape 1 · Échauffement : les calculs de LibraryManager.
// Des fonctions simples : on leur donne des nombres, elles renvoient un résultat.
describe('LibraryManager · calculs', () => {
  const manager = new LibraryManager();

  it('additionne deux nombres', () => {
    // Arrange
    const a = 2;
    const b = 3;

    // Act
    const result = manager.add(a, b);

    // Assert
    expect(result).toBe(5);
  });

  it('soustrait deux nombres', () => {
    // Arrange
    const a = 5;
    const b = 3;

    // Act
    const result = manager.sub(a, b);

    // Assert
    expect(result).toBe(2);
  });

  it('multiplie deux nombres', () => {
    // Arrange
    const a = 4;
    const b = 5;

    // Act
    const result = manager.mul(a, b);

    // Assert
    expect(result).toBe(20);
  });

  it('divise deux nombres sans garder les décimales', () => {
    // Arrange
    const a = 10;
    const b = 3;

    // Act
    const result = manager.div(a, b);

    // Assert
    expect(result).toBe(3);
  });

  it('refuse de diviser par zéro', () => {
    // Arrange
    const a = 10;
    const b = 0;

    const result = manager.div(a, b);
    // Act & Assert
    expect(result).toBe(0);
  });
});
