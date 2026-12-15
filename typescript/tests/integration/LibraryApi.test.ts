import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { createApp } from '../../src/LibraryController.js';
import {LibraryManager} from "../../src/LibraryManager.js";

// Étape 6 · Test d'intégration : on appelle la vraie API HTTP (controller + manager + données),
// sans démarrer de serveur ni de navigateur, grâce à supertest.
describe('API de la bibliothèque', () => {
  const app = createApp();
  const manager = new LibraryManager();

  beforeEach(() => {
    // La « base de données » est partagée par tous les tests (tableaux statiques) :
    // on la remet dans son état de départ avant chaque test.
    DatabaseHelper.reset();
  });

  it('GET /books renvoie la liste des livres', async () => {
    const response = await request(app).get('/books');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
    expect(response.body[0].title).toBe('Clean Code');
  });

  it('POST /loans crée un emprunt', async () => {
    const response = await request(app)
      .post('/loans')
      .send({ isbn: '123-456', userName: 'Alice' });

    expect(response.status).toBe(200);
    expect(response.body.book.isbn).toBe('123-456');
    expect(response.body.user.name).toBe('Alice');
  });

  it("GET /users/{name}/loans renvoie les emprunts de l'utilisateur", async () => {
    // Arrange : Alice emprunte « Clean Code »
    manager.createLoan('123-456', 'Alice');

    // Act
    const response = await request(app).get('/users/Alice/loans');

    // Assert
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].book.isbn).toBe('123-456');
  });

  it('GET /users/{name}/loans renvoie une liste vide pour un utilisateur sans emprunt', async () => {
    // Arrange : au démarrage, Bob n'a aucun emprunt

    // Act
    const response = await request(app).get('/users/Bob/loans');

    // Assert
    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  it('GET /users/{name}/loans répond 404 pour un utilisateur inconnu', async () => {
    // Arrange : aucun utilisateur ne s'appelle « Inconnu »

    // Act
    const response = await request(app).get('/users/frigiel/loans');

    // Assert
    expect(response.status).toBe(404);
  });
});
