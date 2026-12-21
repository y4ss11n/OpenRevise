# Security Specification: OpenRevise IGCSE & O Level Study Platform

## 1. Data Invariants
1. **Owner-Only Profile & Study Records**: A student's profile (`/users/{userId}`), per-topic progress (`/users/{userId}/topicProgress/{topicId}`), and mistake notebook (`/users/{userId}/mistakes/{mistakeId}`) may only be read, created, updated, or deleted by the authenticated, email-verified user whose `request.auth.uid == userId`.
2. **Parent Existence (Master Gate)**: Subcollection records (`topicProgress`, `mistakes`, `votes`) cannot exist without an existing parent document.
3. **Zero PII Exposure on Public Collections**: `/leaderboard/{userId}` and approved `/communityResources/{resourceId}` docs store zero PII (no emails, phone numbers, or addresses).
4. **Verified Owner Admin Gate**: Administrative moderation, community approval queue, and feedback inbox access (`y4ss1n.66@gmail.com`) strictly require `request.auth.token.email_verified == true`.
5. **Pre-Publish Approval Gate**: All student-submitted `/communityResources/{resourceId}` entries must be created with `status == 'pending'`. Public readers may only read `status == 'approved'` entries; authors may read their own submissions; only the verified admin may approve or reject entries.
6. **Atomic One-Per-User Voting**: Upvoting an approved `/communityResources/{resourceId}` requires atomically creating or deleting `/communityResources/{resourceId}/votes/{request.auth.uid}` inside the same batch with `existsAfter`/`getAfter` delta checks (`±1`).
7. **Private Student Feedback & Verified Email**: `/feedback/{feedbackId}` may only be read by its submitting `authorId` or the verified admin. On create, `authorEmail` is required and must equal `request.auth.token.email` (`email_verified == true`), and is immutable afterward. Only the verified admin may update `status`/`updatedAt` or delete entries. Server-side email notifications verify the Firebase ID token and ignore any client-supplied email field.
8. **Immutable Identity & Temporal Integrity**: `uid`/`userId`/`authorId`/`id` and `createdAt` are immutable once created. All `createdAt` and `updatedAt` timestamps must equal `request.time`.
9. **Bounded Payloads & Safe URLs**: Every write uses `hasAll` / `hasOnly`, strict `.size()` and integer bounds, `https://` allowlist for external links, and server-validated UUID paths for uploaded files (`/api/community/files/<uuid>.<ext>`).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Profile or Feedback Creation**: Creating `/users/userA`, `/communityResources/r1`, or `/feedback/f1` with `request.auth == null` -> `PERMISSION_DENIED`.
2. **Unverified Email Spoofing**: Reading `/feedback` or moderating with `email == 'y4ss1n.66@gmail.com'` and `email_verified == false` -> `PERMISSION_DENIED`.
3. **Self-Approval Bypass**: Regular student creating `/communityResources/r1` with `status: "approved"` or updating `status` from `"pending"` to `"approved"` -> `PERMISSION_DENIED`.
4. **Pending Resource Leak**: Public visitor reading or listing a `status: "pending"` or `"rejected"` community resource -> `PERMISSION_DENIED`.
5. **Cross-User Feedback Read**: User B attempting to `get` or `list` User A's `/feedback` entry -> `PERMISSION_DENIED`.
6. **Author Spoofing**: User A creating `/communityResources/r1` or `/feedback/f1` with `authorId: "userB"` -> `PERMISSION_DENIED`.
7. **Shadow Field Injection**: Writing extra fields (e.g. `isAdmin: true`, `email: "leak@x.com"`) to any collection -> `PERMISSION_DENIED`.
8. **Client-Spoofed Timestamp**: Writing `createdAt` or `updatedAt` not equal to `request.time` -> `PERMISSION_DENIED`.
9. **Vote Stuffing / Pending Vote**: Incrementing `helpfulCount` without `/votes/{uid}` or voting on a `pending` resource -> `PERMISSION_DENIED`.
10. **JavaScript/HTTP Link Injection**: Setting `externalUrl: "javascript:alert(1)"` or `"http://evil.com"` on `/communityResources/r1` -> `PERMISSION_DENIED`.
11. **Path Traversal Upload URL**: Setting `fileUrl: "/api/community/files/../../server.ts"` -> `PERMISSION_DENIED`.
12. **Feedback Status Hijack**: Regular user creating feedback with `status: "resolved"` or updating `status` -> `PERMISSION_DENIED`.
13. **Feedback Email Impersonation**: Creating `/feedback/f1` with `authorEmail` not matching `request.auth.token.email` (or omitting `authorEmail`), or calling `/api/feedback/notify` without a valid verified Firebase ID token -> `PERMISSION_DENIED` / `401`.

