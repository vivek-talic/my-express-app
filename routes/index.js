const express = require('express');
const router = express.Router();
const geoip = require('geoip-lite');

// Example route
// router.get('/', (req, res) => {
//   res.json({ message: 'Hello, Express!' });
// });

router.get('/', (req, res) => {
  // const ipLocation = geoip.lookup(req.params.ip);
  const ipAddress =
    req.headers["x-forwarded-for"]?.split(",")[0] ||
    req.socket.remoteAddress;
  const ipLocation = geoip.lookup(ipAddress);
  if (!ipLocation) {
    return res.status(404).send(`Location not found for the given IP. ${ipAddress}`);
  }
  res.json(ipLocation);
});


module.exports = router;
