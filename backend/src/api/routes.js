import express from 'express';

import songsRoute from './components/parser/songs/songs-route.js';

import { ayatController } from './components/parser/ayat/ayat-controller.js';

import {
  docsJadwal,
  docsLiturgi,
} from './components/parser/docs/docs-controller.js';
import docsMakerRoute from './components/docs-maker/docs-maker-route.js';

import csrfMiddleware from './middleware/csrfMiddleware.js';

export default () => {
  const app = express.Router();

  app.get('/csrf-token', csrfMiddleware, async (req, res) => {
    res.json({ csrfToken: req.cookies.csrf_token_client });
  });

  app.post('/liturgi', docsLiturgi);
  app.post('/jadwal', docsJadwal);

  docsMakerRoute(app);

  app.get('/ayat/:book', ayatController);

  songsRoute(app);

  return app;
};
