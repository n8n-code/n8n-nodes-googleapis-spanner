# @n8n-dev/n8n-nodes-googleapis-spanner

![googleapis-spanner Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-googleapis-spanner.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-googleapis-spanner)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing googleapis-spanner API integrations by hand.**

Every time you connect n8n to googleapis-spanner, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to googleapis-spanner took 5 minutes, not half a day?**

This node gives you **2+ resources** out of the box: **Projects**, **Scans**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-googleapis-spanner
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-googleapis-spanner`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **googleapis-spanner API** → paste your API key
3. Drag the **googleapis-spanner** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Projects</b> (38 operations)</summary>

- Delete Spanner Projects Instances Databases Drop Database
- Get Spanner Projects Instances Databases Get Ddl
- Patch Spanner Projects Instances Databases Update Ddl
- Get Spanner Projects Instances Databases Sessions List
- Post Spanner Projects Instances Databases Sessions Create
- Post Spanner Projects Instances Databases Sessions Batch Create
- Delete Spanner Projects Instances Operations Delete
- Get Spanner Projects Instances Operations List
- Patch Spanner Projects Instances Databases Patch
- Get Spanner Projects Instances Databases Get Scans
- Post Spanner Projects Instances Operations Cancel
- Get Spanner Projects Instances Backup Operations List
- Get Spanner Projects Instances Backups List
- Post Spanner Projects Instances Backups Create
- Post Spanner Projects Instances Backups Copy
- Get Spanner Projects Instances Database Operations List
- Get Spanner Projects Instances Databases Database Roles List
- Get Spanner Projects Instances Databases List
- Post Spanner Projects Instances Databases Create
- Post Spanner Projects Instances Databases Restore
- Get Spanner Projects Instance Config Operations List
- Get Spanner Projects Instance Configs List
- Post Spanner Projects Instance Configs Create
- Get Spanner Projects Instances List
- Post Spanner Projects Instances Create
- Post Spanner Projects Instances Databases Get Iam Policy
- Post Spanner Projects Instances Databases Set Iam Policy
- Post Spanner Projects Instances Databases Database Roles Test Iam Permissions
- Post Spanner Projects Instances Databases Sessions Begin Transaction
- Post Spanner Projects Instances Databases Sessions Commit
- Post Spanner Projects Instances Databases Sessions Execute Batch Dml
- Post Spanner Projects Instances Databases Sessions Execute SQL
- Post Spanner Projects Instances Databases Sessions Execute Streaming SQL
- Post Spanner Projects Instances Databases Sessions Partition Query
- Post Spanner Projects Instances Databases Sessions Partition Read
- Post Spanner Projects Instances Databases Sessions Read
- Post Spanner Projects Instances Databases Sessions Rollback
- Post Spanner Projects Instances Databases Sessions Streaming Read

</details>

<details>
<summary><b>Scans</b> (1 operations)</summary>

- Get Spanner Scans List

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from googleapis-spanner docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official googleapis-spanner OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **googleapis-spanner** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the googleapis-spanner API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
