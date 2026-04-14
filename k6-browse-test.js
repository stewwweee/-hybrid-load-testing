// k6-browse-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export default function () {
  // Hit the main frontend URL
  const res = http.get('https://bstackdemo.com/');
  
  check(res, {
    'homepage loaded': (r) => r.status === 200,
  });
  
  sleep(Math.random() * 2); // Random sleep between 0 and 2 seconds
}