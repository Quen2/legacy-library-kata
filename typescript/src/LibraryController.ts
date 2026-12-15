import express from 'express';
import type { Book } from './Book.js';
import { LibraryManager } from './LibraryManager.js';
import type { Loan } from './Loan.js';
import type { User } from './User.js';

export class LibraryController {
  private manager = new LibraryManager();

  // POST /loans
  createLoan(request: Record<string, string>): Loan | null {
    return this.manager.createLoan(request['isbn'], request['userName']);
  }

  // GET /users/:name/loans
  getUserLoans(name: string): Loan[] | null {
    // Exposes internal structure and uses static state directly
    const user = LibraryManager.users.find((u) => u.name != null && u.name === name) ?? null;
    return user != null ? user.loans : null;
  }

  // GET /books
  getBooks(): Book[] { return LibraryManager.books; }

  // GET /users
  getUsers(): User[] { return LibraryManager.users; }
}

export function createApp(): express.Express {
  const app = express();
  app.use(express.json());
  const controller = new LibraryController();

  app.post('/loans', (req, res) => {
    res.json(controller.createLoan(req.body));
  });
  app.get('/users/:name/loans', (req, res) => {
    const loans = controller.getUserLoans(req.params.name);

    if (loans === null) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json(controller.getUserLoans(req.params.name));
  });
  app.get('/books', (req, res) => {
    res.json(controller.getBooks());
  });
  app.get('/users', (req, res) => {
    res.json(controller.getUsers());
  });

  return app;
}
