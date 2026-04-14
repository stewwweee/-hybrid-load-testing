// main.js
import apiTest from './k6-api-test.js';
import browseTest from './k6-browse-test.js';
import offersTest from './k6-offers-test.js';

export default function () {
  // Execute all three scripts sequentially for each Virtual User
  apiTest();
  browseTest();
  offersTest();
}