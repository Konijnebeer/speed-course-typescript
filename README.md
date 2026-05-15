# TypeScript speed course

Repository for the TypeScript speed course 2026. Includes some simple exercises to get you started with TypeScript.

## Opdracht 1

Basic types

## Opdracht 2

Operators on types

# PNPM

PNPM as your package manager. It is faster, less resource-intensive, and 'safer' than NPM.

```bash
# Install pnpm
npm install -g pnpm
# Set the minimum release age to 24 hours
pnpm config set minimumReleaseAge 1440
# Block exotic subdependencies (i.e. packages coming from git repositories)
pnpm config set block-exotic-subdeps true
# Approve builds - defaults to false
```
