let cachedApp = null;

module.exports = (req, res) => {
  try {
    if (!cachedApp) {
      const loaded = require('./_app.js');
      cachedApp = loaded.default || loaded.app || loaded;
    }
    return cachedApp(req, res);
  } catch (err) {
    console.error('API boot error:', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        error: err && err.message ? err.message : String(err),
        code: err && err.code ? err.code : undefined,
      })
    );
  }
};
