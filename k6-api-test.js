// k6-api-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export default function () {
  // Hit the backend API endpoint that populates the UI
  const res = http.get('https://bstackdemo.com/api/products');
  
  // Validate the response
  check(res, {
    'is status 200': (r) => r.status === 200,
    'returns products data': (r) => r.body.includes('products'),
  });
  
  // A brief pause between iterations
  sleep(1);
}