---
title: The Psychology and Mechanics of Effective Pair Programming
date: 2020-06-18T10:10:10
author: Jenny Fung
tags:
  - Technology
  - Software
  - Communication
  - Psychology
  - Azavea
---

### Effective Pair Programming 

After some great pair programming sessions this month, I have been reflecting on the mechanics of successful pairing. There is a lot more than meets the eye! [You can read a lot about pair programming](guide), but I think successful pairing is a mentality.

<!--more-->

In this mentality, people, not the computer problem, are the priority. To explain, when all participants share the same information about and understanding of the problem at hand, everyone can contribute better ideas, questions, and solutions, no matter the difference in their level of expertise in that area of a codebase or in title. It takes time and effort to constantly and actively keep all participants on the same page, but it pays off in many dimensions. Internalize that pairing is an open learning opportunity for everyone. Expect to [admit your ignorance in real time](learninpublic). Frankly, I find this socially terrifying to do. I have to remind myself that the alternative, stewing in fear, feels even worse and is less productive before I’m able to take the leap.

So that’s the big picture. What do the mechanics look like in practice? Here are some examples.

#### Screen sharing is a must

Selected tools should be comfortable for all participants. Ideally, drive control will be shared, all the time or in alternation as possible. For local development, we’ve had good experiences remotely pairing using video chat for face and browser sharing alongside LiveShare on VSCode for collaborative coding. When cruising a remote computer, ssh & tmux allow sharing terminal sessions. Shared terminals are particularly helpful for users of command-line text editors.

#### Keep talking

Unplanned silence is unlikely if you’re doing it right. Explain everything you are thinking or intending. What questions are running through your head? What is the next piece of information you all need? Do you feel stuck, and why? Share them aloud. If everyone is silent, more than likely your minds aren’t blank, but rather you aren’t sharing.

Freely ask what your pair partners are thinking if there is ambiguity or unplanned silence.

#### Summarize and resummarize

A lot can happen during a pairing session and it is easy to fall out of sync or forget details. Occasionally summarizing along the way is a good way to stay on track and learn more deeply.

At the end of pairing, make sure you leave on the same page and reflect on what worked/didn’t (a meta retrospective). Capture high-level takeaways in writing immediately afterward. 

Here is an exemplary summary Rocky, an Operations Engineer at Azavea, left in an in-progress pull request after we paired to debug failing signed URL uploads to s3 from a Django/React app:

```
Pairing summary:
- Worked out issues in the ECS task definition.
- Setup proper CORs rules for the bucket.
- Hit a snag with a 403 Forbidden response with the uploads.
- Relaxed the IAM policy and CORs rules, with no success.
- Followed the entire request / response lifecycle to look for anomalies.
- Setup a dev environment on the staging Bastion w/ an instance profile to replicate the task execution environment.
- In a Django shell, followed https://boto3.amazonaws.com/v1/documentation/api/latest/guide/s3-presigned-urls.html, and then used the resulting payload to successfully upload a file with Paw.
- Put the failed request from Chrome next to the successful request in Paw to see what was different.
- Aligned the request we were making in frontend code to look like the request from Paw, and success 🎉
- Identified that the discrepancies in the request bodies aligned with a discrepancy between our frontend and the legacy code
Our next steps are:
- Jenny will clean things up, including working out the best way to handle the bucket ACL.
- Rocky will take the baton and persist changes to the bucket ACL in Terraform.
- Rocky will tighten up the IAM policy and CORs rules.
- Rocky will take one, final, holistic pass at the entire changeset.
```
----

Written for the company blog of former employer Azavea, now Element84 by acquisition.

Curious for more? See [the blogs I wrote][my blogs] for Azavea or peruse other geospatial, company, and web software content.

[my blogs]: https://element84.com/author/jfung/
[guide]: https://martinfowler.com/articles/on-pair-programming.html
[learninpublic]: https://swyx.io/learn-in-public
