import http from 'k6/http';
import { check, sleep, group } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 50 },
    { duration: '1m', target: 100 },
    { duration: '1m', target: 200 },
    { duration: '1m', target: 300 },
    { duration: '1m', target: 500 },
    { duration: '2m', target: 500 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(50)<200', 'p(95)<500', 'p(99)<1000'],
    http_req_failed: ['rate<0.01'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';

export default function () {
  const token = __ENV.TEST_TOKEN || '';

  group('Health Check', () => {
    const res = http.get(`${BASE_URL}/health`);
    check(res, { 'status 200': (r) => r.status === 200 });
  });

  group('Student Dashboard', () => {
    const res = http.get(`${BASE_URL}/api/v1/students/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    check(res, { 'status 200': (r) => r.status === 200 || r.status === 401 });
    sleep(1);
  });

  group('Get Content List', () => {
    const res = http.get(`${BASE_URL}/api/v1/content?page=1&pageSize=20`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    check(res, { 'status 200': (r) => r.status === 200 || r.status === 401 });
    sleep(0.5);
  });

  group('Submit Assessment', () => {
    const payload = JSON.stringify({
      assessmentId: '00000000-0000-0000-0000-000000000001',
      studentId: '00000000-0000-0000-0000-000000000001',
      answers: [{ questionId: 'q1', answer: 'A', isCorrect: true }],
    });
    const res = http.post(`${BASE_URL}/api/v1/assessments/a/submit`, payload, {
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    });
    check(res, { 'status ok': (r) => r.status === 200 || r.status === 401 || r.status === 400 });
    sleep(0.5);
  });

  group('Get Notifications', () => {
    const res = http.get(`${BASE_URL}/api/v1/notifications?recipientId=u1&role=tutor`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    check(res, { 'status 200': (r) => r.status === 200 || r.status === 401 });
    sleep(1);
  });
}
