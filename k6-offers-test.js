// k6-offers-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export default function () {
  // Hit the offers API
  const res = http.get('https://bstackdemo.com/api/offers');
  
  check(res, {
    'offers api status is 200': (r) => r.status === 200,
  });
  
  sleep(1);
}